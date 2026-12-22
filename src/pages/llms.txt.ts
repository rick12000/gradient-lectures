import type { APIRoute } from 'astro';
import { TRACK_ORDER, trackOverviews } from '../data/trackOverviews';

/**
 * Generated at build time from the same track data that drives the sidebar, track cards
 * and track pages, so the machine-readable index always matches the site.
 * Format follows the llms.txt convention (https://llmstxt.org): a title, a summary,
 * then sections of links with short descriptions.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = new URL(import.meta.env.BASE_URL, site).href.replace(/\/$/, '');

  const lines: string[] = [
    '# Gradient Lectures',
    '',
    '> A free, open, and deeply interconnected repository of machine learning and mathematical knowledge: learning tracks and lecture notes on A/B testing and experimentation, Bayesian statistics, and causal inference. Notes use Markdown with LaTeX math and Mermaid diagrams. Content is MIT licensed.',
    '',
  ];

  for (const id of TRACK_ORDER) {
    const track = trackOverviews[id];
    lines.push(`## ${track.title}`, '', `${track.summary}`, '');
    lines.push(`- [${track.title} track overview](${origin}${track.href}): ${track.hours} estimated hour${track.hours === 1 ? '' : 's'}.`);
    for (const section of track.sections) {
      for (const note of section.notes) {
        if (note.comingSoon) continue;
        lines.push(`- [${note.title}](${origin}${note.href}): ${note.description}`);
      }
    }
    lines.push('');
  }

  lines.push('## Optional', '', `- [Learning tracks](${origin}/learning-tracks/): all tracks in one list.`, `- [Contribute](${origin}/contribute/): report typos, math errors, or broken charts.`, '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
