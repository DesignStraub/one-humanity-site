/* Start page: the projects from projects.data.js. Language, search and light/dark: page.js. */
(() => {
  const { STATUS, AREAS, esc, href, out } = window.OH

  const card = (p, lang) => {
    const words = p[lang] || p.en, pic = p.art || p.image, state = p.status !== 'new' && STATUS[p.status]
    return `<a gem="card" href="${esc(href(p))}"${out(href(p))}>` +
      (pic ? `<img src="${esc(pic.src)}" width="${pic.w}" height="${pic.h}" loading="lazy" alt="${esc(pic.alt[lang])}">` : '') +
      `<h3>${esc(words.title)}</h3>${words.tagline ? `<p>${esc(words.tagline)}</p>` : ''}${state ? `<span gem="chip">${state[lang === 'de' ? 1 : 0]}</span>` : ''}</a>`
  }
  const projects = (lang, open) => { // one tab per area; the tab that was open stays open
    const box = document.createElement('div')
    box.id = 'projects'; box.setAttribute('gem', 'tabs')
    box.innerHTML = AREAS.map(([id, en, de, icon]) => {
      const own = window.OH_PROJECTS.filter(p => p.group === id && p.id !== 'yusu')
      return own.length ? `<section aria-label="${lang === 'de' ? de : en}" icon="${icon}" badge="${own.length}"><div gem="carousel" style="--min:280px">${own.map(p => card(p, lang)).join('')}</div></section>` : ''
    }).join('')
    document.querySelector('#projects').replaceWith(box)
    if (open > 0) requestAnimationFrame(() => box.querySelectorAll('[role=tab]')[open]?.click())
  }

  const put = (id, html, gem, tag = 'div') => { const el = document.createElement(tag); el.id = id; if (gem) el.setAttribute('gem', gem); el.innerHTML = html; document.querySelector('#' + id).replaceWith(el); return el }
  const fromData = lang => { // everything that is counted or listed comes from projects.data.js
    const t = (en, de) => lang === 'de' ? de : en, all = window.OH_PROJECTS, yusu = all.find(p => p.id === 'yusu'), steps = yusu[lang].timeline
    const item = s => `<li${s.state === 'now' ? ' aria-current="true"' : ''}><small>${{ done: t('Done', 'Fertig'), now: t('Now', 'Jetzt'), next: t('Next', 'Als Nächstes') }[s.state]}</small><p>${esc(s.text)}</p></li>`
    const past = steps.filter(s => s.state === 'done')
    put('yusu-steps', `<ol gem="timeline">${past.slice(-3).concat(steps.filter(s => s.state !== 'done')).map(item).join('')}</ol><details><summary>${t('What came before', 'Was davor geschah')}</summary><ol gem="timeline">${past.slice(0, -3).map(item).join('')}</ol></details>`)
    const live = all.filter(p => p.group !== 'archive'), open = live.filter(p => p.build && !p.build.href.startsWith('#TODO'))
    const box = put('numbers', `<div gem="stat"><b>${live.length}</b> ${t('projects', 'Projekte')}</div><div gem="stat"><b>${open.length}</b> ${t('with open files', 'mit offenen Dateien')}</div><div gem="stat"><b>1</b> ${t('person, for now', 'Person, bisher')}</div>`, 'grid'); box.style.setProperty('--min', '160px')
  }

  document.addEventListener('oh:lang', ({ detail: lang }) => {
    fromData(lang)
    projects(lang, [...document.querySelectorAll('#projects [role=tab]')].findIndex(t => t.ariaSelected === 'true'))
    area()
  })

  // today's news: picture and up to three headlines, without the heavy ones; if it fails, the block works without them
  fetch('nachrichten/ausgabe.json', { cache: 'no-cache' }).then(r => r.json()).then(({ datum, meldungen }) => {
    const light = meldungen.filter(m => !m.schwer).slice(0, 3)
    if (!light.length) return
    document.querySelector('#news-picture').src = `nachrichten/bilder/${datum}-${light[0].id}.svg`
    document.querySelector('#headlines').innerHTML = light.map(m => `<li>${esc(m.titel)}</li>`).join('')
  }).catch(() => {})

  // #games, #tools and #design open their tab
  const area = () => { const i = AREAS.findIndex(a => '#' + a[0] === location.hash); if (i >= 0) requestAnimationFrame(() => document.querySelectorAll('#projects [role=tab]')[i]?.click()) }
  addEventListener('hashchange', area)

})()
