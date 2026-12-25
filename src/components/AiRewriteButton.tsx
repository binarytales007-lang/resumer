import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface AiSummaryContext {
  jobTitle: string;
  skills: string[];
  experience: Array<{
    role: string;
    company: string;
    bullets: string[];
  }>;
}

interface AiBulletsContext {
  targetTitle: string;
  bullets: string[];
}

type AiRewriteButtonProps =
  | {
      mode: 'summary';
      label?: string;
      context: AiSummaryContext;
      onResult: (text: string) => void;
      onError: (message: string, isRateLimit?: boolean) => void;
    }
  | {
      mode: 'bullets';
      label?: string;
      context: AiBulletsContext;
      onResult: (bullets: string[]) => void;
      onError: (message: string, isRateLimit?: boolean) => void;
    };

export function AiRewriteButton(props: AiRewriteButtonProps) {
  const [loading, setLoading] = useState(false);

  const defaultLabel =
    props.mode === 'summary' ? 'Generate Summary' : 'Enhance Bullet Points';

  async function handleClick() {
    if (loading) return;
    setLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: props.mode,
          context: props.context,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        text?: string;
        bullets?: string[];
        error?: string;
      };

      if (response.status === 429) {
        props.onError(
          data.error || 'AI rate limit reached. Please wait a moment and try again.',
          true
        );
        return;
      }

      if (!response.ok) {
        props.onError(data.error || 'AI generation failed. Please try again.');
        return;
      }

      if (props.mode === 'summary') {
        if (data.text) {
          props.onResult(data.text);
        } else {
          props.onError('No summary text was returned.');
        }
      } else {
        if (data.bullets && data.bullets.length > 0) {
          props.onResult(data.bullets);
        } else if (data.text) {
          const parsed = data.text
            .split('\n')
            .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
            .filter(Boolean);
          props.onResult(parsed.length > 0 ? parsed : [data.text]);
        } else {
          props.onError('No bullet points were returned.');
        }
      }
    } catch {
      props.onError('Unable to reach AI service. Check your connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Sparkles className="h-3.5 w-3.5" />
      )}
      <span>{loading ? 'Generating...' : (props.label ?? defaultLabel)}</span>
    </button>
  );
}
