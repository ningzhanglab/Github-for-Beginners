// Turns the lessons' Markdown into HTML. It understands only the syntax the lessons use,
// and stops the build on anything else, so a page is never silently wrong.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Same anchors GitHub.com makes, so one #link works in both places.
const slug = text => text.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const plain = md => md.replace(/<[^>]*>/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();

const ICON_IMG = /<img src="(?:\.\.\/)?assets\/icons\/([a-z-]+)\.svg" width="(\d+)" height="\d+" alt="">/g;

function inline(text, opts) {
  const kept = [];
  const keep = html => `\u0000${kept.push(html) - 1}\u0000`;
  let s = text
    .replace(/`([^`]+)`/g, (_, code) => keep(`<code>${esc(code)}</code>`))
    .replace(ICON_IMG, (_, name, size) => keep(opts.icon(name, Math.min(+size, 26))))
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) => keep(`<img class="figure" src="${esc(opts.link(url))}" alt="${esc(alt)}">`))
    .replace(/\[((?:[^\[\]]|\[[^\]]*\])+)\]\(([^)\s]+)\)/g, (_, label, url) => keep(`<a href="${esc(opts.link(url))}">${inline(label, opts)}</a>`));
  if (/<\/?[a-zA-Z][^>]*>/.test(s)) throw new Error(`${opts.file}: unsupported HTML in "${text}"`);
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => kept[+i]);
}

const cells = row => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim());

// Returns { html, title, sections: [{ id, title, text }] }.
function render(source, opts) {
  const lines = source.replace(/\r/g, '').split('\n');
  const used = new Map();
  const sections = [];
  let title = '';
  const unique = base => {
    const n = used.get(base) || 0;
    used.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
  const special = l => /^(#{1,4} |```|> |>$|\||- |\d+\. |---$|<details>|<\/details>)/.test(l);

  function blocks(list) {
    let out = '';
    for (let i = 0; i < list.length;) {
      const line = list[i];
      let m;
      if (!line.trim()) { i++; continue; }
      if ((m = /^(#{1,4}) (.*)$/.exec(line))) {
        const level = m[1].length;
        // GitHub.com prefixes a hyphen when a heading starts with an icon; the pages drop it.
        const id = unique(slug(m[2].replace(ICON_IMG, '').trim()));
        const label = plain(m[2]);
        if (level === 1) title = label;
        else sections.push({ id, title: label, text: '' });
        out += `<h${level} id="${id}">${inline(m[2].replace(ICON_IMG, '').trim(), opts)}</h${level}>\n`;
        i++;
        continue;
      }
      if (line.startsWith('```')) {
        const code = [];
        for (i++; i < list.length && !list[i].startsWith('```'); i++) code.push(list[i]);
        if (i === list.length) throw new Error(opts.file + ': unclosed code block');
        i++;
        out += `<pre tabindex="0"><code>${esc(code.join('\n'))}</code></pre>\n`;
        continue;
      }
      if (line.startsWith('<details><summary>')) {
        m = /^<details><summary>(.*?)<\/summary>(.*)$/.exec(line);
        if (!m) throw new Error(opts.file + ': write <summary> on one line');
        const body = [];
        let rest = m[2];
        if (rest.endsWith('</details>')) rest = rest.slice(0, -10);
        else {
          for (i++; i < list.length && list[i] !== '</details>'; i++) body.push(list[i]);
          if (i === list.length) throw new Error(opts.file + ': unclosed <details>');
        }
        i++;
        out += `<details><summary>${inline(m[1], opts)}</summary>\n${blocks([rest, ...body])}</details>\n`;
        continue;
      }
      if (line === '---') { out += '<hr>\n'; i++; continue; }
      if (line.startsWith('>')) {
        const quote = [];
        for (; i < list.length && list[i].startsWith('>'); i++) quote.push(list[i].replace(/^> ?/, ''));
        const warn = quote[0].includes('assets/icons/warning.svg');
        out += `<blockquote${warn ? ' class="watch"' : ''}>\n${blocks(quote)}</blockquote>\n`;
        continue;
      }
      if (line.startsWith('|')) {
        const rows = [];
        for (; i < list.length && list[i].startsWith('|'); i++) rows.push(list[i]);
        if (!/^\|[\s:|-]+\|$/.test(rows[1] || '')) throw new Error(opts.file + ': table without a divider row');
        const head = cells(rows[0]);
        const tr = (row, tag) => `<tr>${cells(row).map(c => `<${tag}>${inline(c, opts)}</${tag}>`).join('')}</tr>`;
        out += `<div class="table-wrap" tabindex="0"><table>${head.some(Boolean) ? `<thead>${tr(rows[0], 'th')}</thead>` : ''}<tbody>${rows.slice(2).map(r => tr(r, 'td')).join('')}</tbody></table></div>\n`;
        continue;
      }
      if ((m = /^(- |\d+\. )/.exec(line))) {
        const ordered = m[1] !== '- ';
        const marker = ordered ? /^\d+\. / : /^- /;
        const items = [];
        const start = ordered ? parseInt(line, 10) : 1;
        while (i < list.length && marker.test(list[i])) {
          let item = list[i++].replace(marker, '');
          const nested = [];
          while (i < list.length && /^ {2,}\S/.test(list[i])) nested.push(list[i++].replace(/^ {2,3}/, ''));
          item = item.replace(/^\[ \] /, '☐ ');
          items.push(`<li>${inline(item, opts)}${nested.length ? '\n' + blocks(nested) : ''}</li>`);
        }
        out += ordered ? `<ol${start > 1 ? ` start="${start}"` : ''}>${items.join('')}</ol>\n` : `<ul>${items.join('')}</ul>\n`;
        continue;
      }
      const para = [line];
      for (i++; i < list.length && list[i].trim() && !special(list[i]); i++) para.push(list[i]);
      const text = para.join(' ');
      if (sections.length) sections[sections.length - 1].text += ' ' + plain(text);
      const where = /^<img src="[^"]*assets\/icons\/[a-z-]+\.svg"[^>]*> \*\*(In |On |Done by|Desktop)/.test(text);
      out += `<p${where ? ' class="where"' : ''}>${inline(text, opts)}</p>\n`;
    }
    return out;
  }

  const html = blocks(lines);
  return { html, title, sections };
}

module.exports = { render, slug, plain, esc };
