/* Every page: language, search, year, and the light/dark choice.
   English lives in the HTML. German comes from data-de / data-de-<attribute> next to it,
   from window.OH_I18N.de by data-i18n key, or from a block with data-lang-content="de". */
(() => {
  const root = document.documentElement, $$ = s => document.querySelectorAll(s)
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch { return null } }
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const STATUS = {
    live: ['In daily use', 'Täglich im Einsatz'], wip: ['In development', 'In Entwicklung'], concept: ['Design study', 'Designstudie'],
    playable: ['Playable', 'Spielbar'], new: ['New', 'Neu'], free: ['Freely available', 'Frei verfügbar'], testing: ['In testing', 'Im Test'],
    design: ['In design', 'In Gestaltung'], sketch: ['Sketch', 'Skizze'], open: ['Open', 'Offen'],
  }
  const AREAS = [['tools', 'Tools', 'Werkzeuge', 'settings'], ['design', '3D design', '3D-Design', 'cube'], ['games', 'Games', 'Games', 'play'], ['robotics', 'Robotics', 'Robotik', 'robot']]
  const href = p => p.link || 'tools.html#project-' + p.id
  const out = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''
  window.OH = { STATUS, AREAS, esc, href, out }

  const search = lang => {
    const old = document.querySelector('#find'); if (!old || !window.OH_PROJECTS) return
    const t = (en, de) => lang === 'de' ? de : en, find = document.createElement('dialog')
    find.id = 'find'; find.setAttribute('gem', 'palette'); find.setAttribute('aria-label', t('Search', 'Suchen'))
    find.innerHTML = window.OH_PROJECTS.map(p => { const a = AREAS.find(a => a[0] === p.group) || ['', 'Archive', 'Archiv', 'folder']; return `<a href="${esc(href(p))}" icon="${a[3]}">${esc((p[lang] || p.en).title)} <small>${t(a[1], a[2])}</small></a>` }).join('') +
      `<a href="${t('news.html', 'nachrichten.html')}" icon="bell">${t('News without alarm', 'Nachrichten ohne Alarm')}</a><a href="galerie.html" icon="map">${t('3D gallery', '3D-Galerie')}</a><button icon="moon" onclick="GEM.theme('yin')">${t('Dark mode', 'Dunkel')}</button><button icon="sun" onclick="GEM.theme('yang')">${t('Light mode', 'Hell')}</button>`
    old.replaceWith(find)
  }

  const keep = (el, name, now) => { const k = 'data-en' + (name && '-' + name); if (!el.hasAttribute(k)) el.setAttribute(k, now); return el.getAttribute(k) }
  const set = lang => {
    const de = lang === 'de', words = window.OH_I18N?.de || {}
    if (!root.hasAttribute('data-lang-fixed')) root.lang = lang // legal texts are German either way
    for (const el of $$('[data-de], [data-i18n]')) { const en = keep(el, '', el.innerHTML); el.innerHTML = de ? el.dataset.de ?? words[el.dataset.i18n] ?? en : en }
    for (const name of ['alt', 'aria-label', 'href']) for (const el of $$(`[data-de-${name}]`)) { const en = keep(el, name, el.getAttribute(name)); el.setAttribute(name, de ? el.getAttribute('data-de-' + name) : en) }
    for (const el of $$('[data-i18n-attr]')) for (const pair of el.dataset.i18nAttr.split(',')) { const [name, key] = pair.split(':').map(s => s.trim()), en = keep(el, name, el.getAttribute(name)); el.setAttribute(name, de && words[key] || en) }
    for (const el of $$('[data-lang-content]')) el.hidden = el.dataset.langContent !== lang
    search(lang)
    document.dispatchEvent(new CustomEvent('oh:lang', { detail: lang }))
  }
  document.querySelector('#language')?.addEventListener('click', e => {
    const lang = e.target.closest('[data-lang]')?.dataset.lang; if (!lang) return
    store('oh-lang', lang); set(lang); document.querySelector('#language').hidePopover()
  })
  if (location.hash) { root.style.scrollBehavior = 'auto'; addEventListener('load', () => setTimeout(() => { root.style.scrollBehavior = '' }, 300)) } // a link into a page lands there at once
  for (const el of $$('[data-year]')) el.textContent = new Date().getFullYear()
  document.addEventListener('DOMContentLoaded', () => set((new URLSearchParams(location.search).get('lang') || store('oh-lang')) === 'de' ? 'de' : 'en')) // after the page's own scripts
  new MutationObserver(() => { const t = root.getAttribute('tone'); store('onehumanity-theme', t ? (t === 'yin' ? 'dark' : 'light') : null) }).observe(root, { attributes: true, attributeFilter: ['tone'] })
})()
