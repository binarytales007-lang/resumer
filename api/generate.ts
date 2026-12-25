import type { VercelRequest, VercelResponse } from '@vercel/node';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const SYSTEM_PROMPT =
  'Return only concise, ATS-friendly resume text with strong action verbs—no intro or markdown filler';

const MODEL_CHAIN = [
  'openrouter/free',
  'google/gemma-4-26b-a4b-it:free',
  'nvidia/nemotron-3.5-lightning:free',
] as const;

interface GenerateBody {
  type?: 'summary' | 'bullets';
  context?: {
    jobTitle?: string;
    skills?: string[];
    experience?: Array<{
      role?: string;
      company?: string;
      bullets?: string[];
    }>;
    targetTitle?: string;
    bullets?: string[];
  };
}

function buildUserPrompt(body: GenerateBody): string {
  const ctx = body.context ?? {};
  if (body.type === 'summary') {
    const expSummary = (ctx.experience ?? [])
      .filter((e) => e.role || e.company)
      .map((e) => `${e.role || 'Role'} at ${e.company || 'Company'}`)
      .join('; ');
    const skillsList = (ctx.skills ?? []).filter(Boolean).join(', ');
    return [
      'Write a 2-3 sentence professional resume summary.',
      ctx.jobTitle ? `Target Job Title: ${ctx.jobTitle}` : '',
      skillsList ? `Key Skills: ${skillsList}` : '',
      expSummary ? `Experience: ${expSummary}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const rawBullets = (ctx.bullets ?? []).filter((b) => b.trim().length > 0);
  return [
    'Rewrite and strengthen each bullet point for maximum ATS impact with quantifiable results where appropriate. Return one bullet per line without bullet symbols or numbering.',
    ctx.targetTitle ? `Role / Project: ${ctx.targetTitle}` : '',
    rawBullets.length > 0
      ? `Current bullets:\n${rawBullets.join('\n')}`
      : 'Draft 3 concise, high-impact resume bullet points for this role/project.',
  ]
    .filter(Boolean)
    .join('\n');
}

function parseBullets(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((line) => line.length > 0);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured on the server.' });
  }

  const body = (req.body ?? {}) as GenerateBody;
  if (body.type !== 'summary' && body.type !== 'bullets') {
    return res.status(400).json({ error: 'Invalid generation type. Expected "summary" or "bullets".' });
  }

  const userPrompt = buildUserPrompt(body);
  let lastStatus = 500;
  let lastError = 'Failed to generate resume content.';

  for (const model of MODEL_CHAIN) {
    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': req.headers.origin ?? 'https://resumer.vercel.app',
          'X-Title': 'Resumer AI',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.4,
          max_tokens: 400,
        }),
      });

      if (response.status === 429) {
        lastStatus = 429;
        lastError = 'AI rate limit reached. Please wait a moment and try again.';
        continue;
      }

      if (!response.ok) {
        lastStatus = response.status;
        const errData = (await response.json().catch(() => ({}))) as { error?: { message?: string } };
        lastError = errData.error?.message || `Upstream AI error (${response.status})`;
        continue;
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data.choices?.[0]?.message?.content?.trim();

      if (!content) {
        lastStatus = 502;
        lastError = 'Empty response from AI provider.';
        continue;
      }

      if (body.type === 'bullets') {
        const bullets = parseBullets(content);
        return res.status(200).json({ text: content, bullets });
      }

      return res.status(200).json({ text: content });
    } catch {
      lastStatus = 502;
      lastError = 'Network error reaching AI provider.';
    }
  }

  return res.status(lastStatus).json({ error: lastError });
}
