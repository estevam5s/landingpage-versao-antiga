const c = function () {
  const t = document.createElement('link').relList;
  if (t && t.supports && t.supports('modulepreload')) return;
  for (const e of document.querySelectorAll('link[rel="modulepreload"]')) s(e);
  new MutationObserver((e) => {
    for (const r of e)
      if (r.type === 'childList')
        for (const n of r.addedNodes) n.tagName === 'LINK' && n.rel === 'modulepreload' && s(n);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(e) {
    const r = {};
    return (
      e.integrity && (r.integrity = e.integrity),
      e.referrerpolicy && (r.referrerPolicy = e.referrerpolicy),
      e.crossorigin === 'use-credentials'
        ? (r.credentials = 'include')
        : e.crossorigin === 'anonymous'
        ? (r.credentials = 'omit')
        : (r.credentials = 'same-origin'),
      r
    );
  }
  function s(e) {
    if (e.ep) return;
    e.ep = !0;
    const r = i(e);
    fetch(e.href, r);
  }
};
c();
async function l() {
  const o = await fetch(
    "https://codinginpublic.dev/api/fetchNotion"
  ).then((t) => t.json().then((i) => i.results));
  document.querySelector('.card-container').innerHTML = o
    .map(
      (t) => `
    <article class="card">
      <img src="${t.properties.Image.files[0].external.url}" alt="${t.properties.Name.title[0].plain_text}"
        class="card__image">
      <h2 class="card__heading">${t.properties.Name.title[0].plain_text}</h2>
      <div class="card__content">
        <p>${t.properties.Content.rich_text[0].plain_text}
        </p>
      </div>
      <a href="${t.properties.Link.url}" class="card__btn">${t.properties.Btn_text.rich_text[0].plain_text}</a>
    </article>
    `
    )
    .join('');
}
l();
