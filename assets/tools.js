/* tools.html: every project with all its stages, from projects.data.js. */
(() => {
  const { STATUS, esc, out } = window.OH
  const draw = lang => {
    const t = (en, de) => lang === 'de' ? de : en, say = v => v && typeof v === 'object' ? v[lang] || v.en : v || ''
    const image = i => `<img src="${esc(i.src)}" width="${i.w}" height="${i.h}" loading="lazy" alt="${esc(say(i.alt))}">`
    const chip = p => STATUS[p.status] ? `<p><span gem="chip">${t(...STATUS[p.status])}</span></p>` : ''
    const button = (l, name, main) => !l?.href ? '' : l.href.startsWith('#TODO')
      ? `<button gem="ghost" disabled>${esc(say(l.label) || name)} · ${t('soon', 'bald')}</button>`
      : `<a gem="${main ? 'button' : 'ghost'}" href="${esc(l.href)}"${out(l.href)}${/\.pdf$/.test(l.href) ? ' download' : ''}>${esc(say(l.label) || name)}</a>`
    const buttons = p => { // the first link that works is the main one
      const all = [p.link && !p.actions && { href: p.link, label: t('Learn more', 'Mehr erfahren') }, ...(p.actions || []), p.demo, p.build, p.buy, p.follow].filter(l => l?.href)
      const main = all.find(l => !l.href.startsWith('#TODO')), names = new Map([[p.build, t('Build it yourself', 'Selbst bauen')], [p.buy, t('Buy it ready-made', 'Fertig kaufen')]])
      return all.length ? `<div gem="row">${all.map(l => button(l, names.get(l), l === main)).join('')}</div>` : ''
    }
    const steps = p => {
      const list = (p[lang] || p.en).timeline || [], now = list.find(s => s.state === 'now'), word = { done: t('Done', 'Fertig'), now: t('Now', 'Jetzt'), next: t('Next', 'Als Nächstes') }
      return list.length ? `<details><summary><span>${t('Stages', 'Etappen')}${now ? ` <small>· ${esc(now.text)}</small>` : ''}</span></summary><ol gem="timeline">${list.map(s => `<li${s.state === 'now' ? ' aria-current="true"' : ''}><small>${word[s.state] || ''}</small><p>${esc(s.text)}</p></li>`).join('')}</ol></details>` : ''
    }
    const pictures = p => {
      const now = p.now?.items || [], clips = now.filter(i => i.video), shots = [...now.filter(i => i.src), ...(p.art && p.image ? [p.image] : []), ...(p.gallery || [])], n = clips.length + shots.length
      return n ? `<details><summary><span>${t('Pictures', 'Bilder')}${clips.length ? t(' and videos', ' und Videos') : ''} <small>· ${n}</small></span></summary><div>` +
        (clips.length ? `<div gem="grid" style="--min:200px;margin-bottom:20px">${clips.map(c => `<figure gem="media" style="--ratio:3/4"><video controls muted loop playsinline preload="none" poster="${esc(c.poster)}" src="${esc(c.video)}" aria-label="${esc(say(c.alt))}"></video><figcaption>${esc(say(c.caption))}</figcaption></figure>`).join('')}</div>` : '') +
        `<div gem="gallery" style="--min:200px">${shots.map(image).join('')}</div></div></details>` : ''
    }
    const big = p => {
      const w = p[lang] || p.en, pic = p.art || p.image
      return `<article class="project" id="project-${p.id}"><div gem="split"><div>${chip(p)}<h3>${esc(w.title)}</h3>${w.tagline ? `<p class="lead">${esc(w.tagline)}</p>` : ''}<p>${esc(w.text)}</p>` +
        `${w.facts?.length ? `<div gem="row" class="facts-row">${w.facts.map(f => `<span gem="chip">${esc(f)}</span>`).join('')}</div>` : ''}${buttons(p)}</div>${pic ? `<figure gem="media" style="--ratio:4/3">${image(pic)}</figure>` : ''}</div>${steps(p)}${pictures(p)}</article>`
    }
    const small = p => { const w = p[lang] || p.en, pic = p.art || p.image; return `<div gem="card" id="project-${p.id}">${pic ? image(pic) : ''}${chip(p)}<h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>${buttons(p)}</div>` }
    // one line per project: what it is, where it stands, where the files and the video are
    const entry = p => {
      const w = p[lang] || p.en, pic = p.image || p.art, steps = w.timeline || [], now = steps.find(s => s.state === 'now') || steps.find(s => s.state === 'next') || steps.at(-1)
      const files = p.build?.href && !p.build.href.startsWith('#TODO') ? p.build.href : '', page = p.link && p.link !== files ? p.link : ''
      const link = (h, name) => h ? `<a href="${esc(h)}"${out(h)}>${name}</a>` : ''
      return `<div class="entry">${pic ? `<img src="${esc(pic.src)}" width="${pic.w}" height="${pic.h}" loading="lazy" alt="">` : '<span></span>'}<div><h3><a href="#project-${p.id}">${esc(w.title)}</a></h3><p>${STATUS[p.status] ? t(...STATUS[p.status]) : ''}</p></div><p>${esc(now?.text || w.tagline || (w.text || '').split(/(?<=[.!?]) /)[0])}</p>` +
        `<div class="links">${link(page, t('Page', 'Seite'))}${link(files, /github\.com/.test(files) ? 'GitHub' : t('Files', 'Dateien'))}${/youtu/.test(p.follow?.href || '') ? link(p.follow.href, 'Video') : ''}</div></div>`
    }
    document.querySelector('#index').innerHTML = [...window.OH_PROJECTS].sort((a, b) => (b.fresh || 0) - (a.fresh || 0)).map(entry).join('')
    for (const box of document.querySelectorAll('[data-projects]')) {
      const [kind, group] = box.dataset.projects.split(':')
      box.innerHTML = window.OH_PROJECTS.filter(p => p.group === group).map(kind === 'cards' ? small : big).join('')
    }
  }
  let first = true
  document.addEventListener('oh:lang', e => {
    draw(e.detail)
    if (first && location.hash.startsWith('#project-')) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
    first = false
  })
})()
