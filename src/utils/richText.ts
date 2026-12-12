// A deliberately tiny body format, rendered without v-html:
//   blank line     -> new paragraph
//   "## text"      -> subheading
//   "- text"       -> bullet item
//   http(s) URLs   -> links
export type Inline = { t: 'text'; v: string } | { t: 'link'; v: string; href: string };
export type Block = { t: 'p'; lines: Inline[][] } | { t: 'h'; v: string } | { t: 'ul'; items: Inline[][] };

const URL_RE = /https?:\/\/[^\s<>"'，。、）)】」]+/g;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of text.matchAll(URL_RE)) {
    const start = m.index ?? 0;
    if (start > last) out.push({ t: 'text', v: text.slice(last, start) });
    out.push({ t: 'link', v: m[0], href: m[0] });
    last = start + m[0].length;
  }
  if (last < text.length) out.push({ t: 'text', v: text.slice(last) });
  return out;
}

export function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of body.replace(/\r\n?/g, '\n').split(/\n{2,}/)) {
    const lines = chunk.split('\n').filter((l) => l.trim() !== '');
    let para: Inline[][] = [];
    let list: Inline[][] = [];
    const flushPara = () => {
      if (para.length) blocks.push({ t: 'p', lines: para });
      para = [];
    };
    const flushList = () => {
      if (list.length) blocks.push({ t: 'ul', items: list });
      list = [];
    };
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('## ')) {
        flushPara();
        flushList();
        blocks.push({ t: 'h', v: trimmed.slice(3) });
      } else if (/^[-•・]\s+/.test(trimmed)) {
        flushPara();
        list.push(parseInline(trimmed.replace(/^[-•・]\s+/, '')));
      } else {
        flushList();
        para.push(parseInline(trimmed));
      }
    }
    flushPara();
    flushList();
  }
  return blocks;
}

/** First paragraph as plain text, for list previews and meta descriptions. */
export function excerpt(body: string, max = 80): string {
  const plain = body
    .replace(/^##\s+/gm, '')
    .replace(/^[-•・]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}
