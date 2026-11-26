import DOMPurify from 'dompurify';
import { marked } from 'marked';

marked.setOptions({
  gfm: true,
  breaks: true,
});

export class AiAssistantMarkdownRenderer {
  public render(markdown: string): HTMLElement {
    const root = document.createElement('div');
    root.style.display = 'flex';
    root.style.flexDirection = 'column';
    root.style.gap = '8px';
    const rendered = marked.parse(markdown) as string;
    const sanitized = DOMPurify.sanitize(rendered, {
      USE_PROFILES: { html: true },
    });
    root.innerHTML = sanitized;
    this.applyMarkdownStyles(root);
    return root;
  }

  private applyMarkdownStyles(root: HTMLElement): void {
    root.style.whiteSpace = 'normal';
    root.style.wordBreak = 'break-word';

    root.querySelectorAll('p').forEach((element) => {
      const p = element as HTMLParagraphElement;
      p.style.margin = '0';
      p.style.fontSize = '14px';
      p.style.lineHeight = '1.6';
      p.style.color = 'var(--text-primary)';
    });

    root.querySelectorAll('h1, h2, h3').forEach((element) => {
      const heading = element as HTMLElement;
      heading.style.margin = '0';
      heading.style.fontWeight = '600';
      heading.style.color = 'var(--text-primary)';
      heading.style.lineHeight = '1.25';
    });

    root.querySelectorAll('h1').forEach((element) => {
      (element as HTMLElement).style.fontSize = '20px';
    });
    root.querySelectorAll('h2').forEach((element) => {
      (element as HTMLElement).style.fontSize = '18px';
    });
    root.querySelectorAll('h3').forEach((element) => {
      (element as HTMLElement).style.fontSize = '14px';
    });

    root.querySelectorAll('ul, ol').forEach((element) => {
      const list = element as HTMLOListElement | HTMLUListElement;
      list.style.margin = '0';
      list.style.paddingLeft = '20px';
      list.style.display = 'flex';
      list.style.flexDirection = 'column';
      list.style.gap = '4px';
    });

    root.querySelectorAll('li').forEach((element) => {
      (element as HTMLLIElement).style.margin = '0';
    });

    root.querySelectorAll('pre').forEach((element) => {
      const pre = element as HTMLPreElement;
      pre.style.margin = '0';
      pre.style.padding = '10px 12px';
      pre.style.borderRadius = '12px';
      pre.style.background = 'var(--text-primary)';
      pre.style.color = 'var(--border-default)';
      pre.style.overflowX = 'auto';
      pre.style.fontSize = '13px';
      pre.style.lineHeight = '1.55';
    });

    root.querySelectorAll('code').forEach((element) => {
      const code = element as HTMLElement;
      if (code.parentElement?.tagName === 'PRE') return;
      code.style.padding = '1px 5px';
      code.style.borderRadius = '6px';
      code.style.background =
        'color-mix(in srgb, var(--border-default) 80%, transparent)';
      code.style.color = 'var(--text-primary)';
      code.style.fontSize = '13px';
      code.style.fontFamily =
        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    });

    root.querySelectorAll('blockquote').forEach((element) => {
      const blockquote = element as HTMLQuoteElement;
      blockquote.style.margin = '0';
      blockquote.style.padding = '2px 0 2px 12px';
      blockquote.style.borderLeft =
        '2px solid color-mix(in srgb, var(--text-muted) 55%, transparent)';
      blockquote.style.color = 'var(--text-secondary)';
    });

    root.querySelectorAll('a').forEach((element) => {
      const link = element as HTMLAnchorElement;
      link.style.color = 'var(--interactive-primary-active)';
      link.style.textDecoration = 'underline';
      link.target = '_blank';
      link.rel = 'noreferrer noopener';
    });

    root.querySelectorAll('table').forEach((element) => {
      const table = element as HTMLTableElement;
      table.style.width = '100%';
      table.style.borderCollapse = 'separate';
      table.style.borderSpacing = '0';
      table.style.fontSize = '13px';
      table.style.border =
        '1px solid color-mix(in srgb, var(--border-default) 82%, transparent)';
      table.style.borderRadius = '12px';
      table.style.background =
        'color-mix(in srgb, var(--surface-base) 98%, transparent)';
    });

    root.querySelectorAll('thead').forEach((element) => {
      (element as HTMLTableSectionElement).style.background =
        'color-mix(in srgb, var(--surface-hover) 96%, transparent)';
    });

    root.querySelectorAll('th').forEach((element) => {
      const cell = element as HTMLTableCellElement;
      cell.style.padding = '10px 12px';
      cell.style.textAlign = 'left';
      cell.style.fontSize = '12px';
      cell.style.fontWeight = '600';
      cell.style.lineHeight = '1.4';
      cell.style.color = 'var(--text-secondary)';
      cell.style.borderBottom =
        '1px solid color-mix(in srgb, var(--border-default) 82%, transparent)';
    });

    root.querySelectorAll('td').forEach((element) => {
      const cell = element as HTMLTableCellElement;
      cell.style.padding = '10px 12px';
      cell.style.textAlign = 'left';
      cell.style.fontSize = '13px';
      cell.style.lineHeight = '1.5';
      cell.style.color = 'var(--text-primary)';
      cell.style.borderBottom =
        '1px solid color-mix(in srgb, var(--border-default) 72%, transparent)';
    });

    root.querySelectorAll('tbody tr:last-child td').forEach((element) => {
      (element as HTMLTableCellElement).style.borderBottom = 'none';
    });

    root.querySelectorAll('hr').forEach((element) => {
      const hr = element as HTMLHRElement;
      hr.style.width = '100%';
      hr.style.border = 'none';
      hr.style.borderTop =
        '1px solid color-mix(in srgb, var(--border-default) 90%, transparent)';
      hr.style.margin = '4px 0';
    });
  }
}
