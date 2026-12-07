export interface ParsedScriptTag {
  src?: string;
  async?: boolean;
  defer?: boolean;
  type?: string;
  id?: string;
  crossOrigin?: 'anonymous' | 'use-credentials' | '';
  inlineCode?: string;
}

export interface ParsedMetaTag {
  name?: string;
  property?: string;
  content?: string;
  httpEquiv?: string;
}

export interface ParsedLinkTag {
  rel?: string;
  href?: string;
  type?: string;
}

export interface ParsedHtmlSnippet {
  metas: ParsedMetaTag[];
  links: ParsedLinkTag[];
  styles: string[];
  scripts: ParsedScriptTag[];
  noscripts: string[];
}

function parseAttrs(attrStr: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(attrStr)) !== null) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return attrs;
}

export function parseHtmlSnippet(raw: string): ParsedHtmlSnippet {
  const result: ParsedHtmlSnippet = {
    metas: [],
    links: [],
    styles: [],
    scripts: [],
    noscripts: [],
  };

  if (!raw || !raw.trim()) return result;

  // Strip HTML comments
  const cleaned = raw.replace(/<!--[\s\S]*?-->/g, '');

  let m: RegExpExecArray | null;

  const metaRe = /<meta\b([^>]*)\/?>/gi;
  while ((m = metaRe.exec(cleaned)) !== null) {
    const a = parseAttrs(m[1]);
    result.metas.push({
      name: a.name,
      property: a.property,
      content: a.content,
      httpEquiv: a['http-equiv'],
    });
  }

  const linkRe = /<link\b([^>]*)\/?>/gi;
  while ((m = linkRe.exec(cleaned)) !== null) {
    const a = parseAttrs(m[1]);
    if (a.href) {
      result.links.push({ rel: a.rel, href: a.href, type: a.type });
    }
  }

  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  while ((m = styleRe.exec(cleaned)) !== null) {
    if (m[1].trim()) result.styles.push(m[1]);
  }

  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  while ((m = scriptRe.exec(cleaned)) !== null) {
    const a = parseAttrs(m[1]);
    const inlineCode = m[2].trim();
    const crossOrigin =
      a.crossorigin === 'use-credentials'
        ? 'use-credentials'
        : 'crossorigin' in a
        ? 'anonymous'
        : undefined;
    if (a.src || inlineCode) {
      result.scripts.push({
        src: a.src,
        async: 'async' in a,
        defer: 'defer' in a,
        type: a.type,
        id: a.id,
        crossOrigin,
        inlineCode: inlineCode || undefined,
      });
    }
  }

  const noscriptRe = /<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi;
  while ((m = noscriptRe.exec(cleaned)) !== null) {
    if (m[1].trim()) result.noscripts.push(m[1]);
  }

  return result;
}
