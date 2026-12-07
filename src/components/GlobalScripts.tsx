import React from 'react';
import { parseHtmlSnippet } from '@/lib/script-parser';

export function GlobalHeaderScripts({ html }: { html: string }) {
  const parsed = parseHtmlSnippet(html);
  const hasAnything =
    parsed.metas.length > 0 ||
    parsed.links.length > 0 ||
    parsed.styles.length > 0 ||
    parsed.scripts.length > 0;

  if (!hasAnything) return null;

  return (
    <>
      {parsed.metas.map((meta, idx) => (
        <meta
          key={`gm-${idx}`}
          {...(meta.name ? { name: meta.name } : {})}
          {...(meta.property ? { property: meta.property } : {})}
          {...(meta.httpEquiv ? { httpEquiv: meta.httpEquiv } : {})}
          {...(meta.content !== undefined ? { content: meta.content } : {})}
        />
      ))}
      {parsed.links.map((lnk, idx) => (
        <link
          key={`gl-${idx}`}
          rel={lnk.rel}
          href={lnk.href}
          type={lnk.type}
        />
      ))}
      {parsed.styles.map((css, idx) => (
        <style key={`gs-${idx}`} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      {parsed.scripts.map((sc, idx) =>
        sc.src ? (
          <script
            key={`ghs-${idx}`}
            id={sc.id}
            src={sc.src}
            async={sc.async}
            defer={sc.defer}
            type={sc.type}
            crossOrigin={sc.crossOrigin}
          />
        ) : (
          <script
            key={`ghs-${idx}`}
            id={sc.id}
            type={sc.type}
            dangerouslySetInnerHTML={{ __html: sc.inlineCode || '' }}
          />
        )
      )}
    </>
  );
}

export function GlobalFooterScripts({ html }: { html: string }) {
  const parsed = parseHtmlSnippet(html);
  const hasAnything =
    parsed.styles.length > 0 ||
    parsed.scripts.length > 0 ||
    parsed.noscripts.length > 0;

  if (!hasAnything) return null;

  return (
    <>
      {parsed.styles.map((css, idx) => (
        <style key={`gfs-css-${idx}`} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      {parsed.noscripts.map((ns, idx) => (
        <noscript key={`gf-ns-${idx}`} dangerouslySetInnerHTML={{ __html: ns }} />
      ))}
      {parsed.scripts.map((sc, idx) =>
        sc.src ? (
          <script
            key={`gfs-${idx}`}
            id={sc.id}
            src={sc.src}
            async={sc.async}
            defer={sc.defer}
            type={sc.type}
            crossOrigin={sc.crossOrigin}
          />
        ) : (
          <script
            key={`gfs-${idx}`}
            id={sc.id}
            type={sc.type}
            dangerouslySetInnerHTML={{ __html: sc.inlineCode || '' }}
          />
        )
      )}
    </>
  );
}
