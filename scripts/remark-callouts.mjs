// Small Markdown helpers for articles. No packages needed.
//   > **Warning:** text      -> a coloured notice box. Also Note, Tip, Danger, Safety, Caution.
//   ![alt](./photo.webp)     -> a figure. An italic line directly under it becomes its caption.
//   ::youtube[VIDEO_ID]      -> an embedded YouTube video (an ID or a youtube.com link).
//   [text](https://x.com/y#aff) -> an affiliate link: opens in a new tab and is marked rel="sponsored".

const KINDS = { warning: 'warning', caution: 'warning', danger: 'danger', safety: 'safety', note: 'note', tip: 'tip' };
const YT = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;
const ytId = (s) => { s = s.trim(); if (/^[\w-]{11}$/.test(s)) return s; const m = s.match(YT); return m ? m[1] : null; };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function walk(node, fn, parent = null, index = 0) {
  fn(node, parent, index);
  if (node.children) for (let i = 0; i < node.children.length; i++) walk(node.children[i], fn, node, i);
}

export default function remarkCallouts() {
  return (tree) => {
    walk(tree, (node, parent, index) => {
      // callouts
      if (node.type === 'blockquote' && node.children?.[0]?.type === 'paragraph') {
        const first = node.children[0].children?.[0];
        if (first?.type === 'strong' && first.children?.[0]?.type === 'text') {
          const word = first.children[0].value.replace(/:\s*$/, '').trim().toLowerCase();
          const kind = KINDS[word];
          if (kind) node.data = { hName: 'aside', hProperties: { className: ['callout', `callout-${kind}`], role: kind === 'danger' || kind === 'warning' ? 'note' : undefined } };
        }
      }
      // figures with captions
      if (node.type === 'paragraph' && node.children?.[0]?.type === 'image') {
        const rest = node.children.slice(1).filter((c) => !(c.type === 'text' && !c.value.trim()));
        if (rest.length === 0 || (rest.length === 1 && rest[0].type === 'emphasis')) {
          node.data = { hName: 'figure', hProperties: { className: ['fig'] } };
          if (rest[0]) rest[0].data = { hName: 'figcaption' };
        }
      }
      // YouTube lines
      if (node.type === 'paragraph' && node.children?.length === 1 && node.children[0].type === 'text' && parent) {
        const m = node.children[0].value.trim().match(/^::youtube\[([^\]]*)\]$/);
        const id = m && ytId(m[1]);
        if (id) parent.children[index] = { type: 'html', value: `<figure class="cp-vid inline"><div class="yt" data-yt="${id}" data-title="YouTube video"><a class="yt-play" href="https://www.youtube.com/watch?v=${id}" aria-label="Play YouTube video"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async"><span class="yt-btn" aria-hidden="true"></span></a></div></figure>` };
      }
      // affiliate links
      if (node.type === 'link' && typeof node.url === 'string' && node.url.endsWith('#aff')) {
        node.url = node.url.slice(0, -4);
        node.data = { hProperties: { rel: 'sponsored nofollow noopener', target: '_blank' } };
        if (parent && !node.__labeled) { node.__labeled = true; parent.children.splice(index + 1, 0, { type: 'html', value: '<span class="aff-label"> (affiliate link)</span>' }); }
      }
    });
  };
}
