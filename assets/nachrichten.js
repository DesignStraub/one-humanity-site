/* Nachrichten: Die Texte stehen fertig im HTML. Hier nur Ausblenden, Vorlesen, Link kopieren und Archiv.
   Einstellungen stehen in der Adresse (?leicht=1), gespeichert wird nichts. */
(() => {
  const $ = id => document.getElementById(id), alle = [...document.querySelectorAll('article')]
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';')
  const da = () => alle.filter(a => !a.hidden)
  const tag = t => { const [j, m, d] = t.split('-'); return new Date(j, m - 1, d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }) }

  const zeige = an => {
    for (const a of alle) a.hidden = an && a.hasAttribute('data-schwer')
    for (const li of $('ueberblick').children) li.hidden = $(li.firstChild.hash.slice(1)).hidden
    const n = da().length, weg = alle.length - n, woerter = da().reduce((s, a) => s + +a.dataset.woerter, 0)
    $('dauer').textContent = `${n} Meldungen, etwa ${Math.max(1, Math.round(woerter / 200))} Minuten Lesezeit`
    $('ausgeblendet').hidden = !an
    $('ausgeblendet').firstChild.textContent = weg ? `${weg === 1 ? 'Eine Meldung' : weg + ' Meldungen'} über Krieg, Tod oder schwere Krankheit ausgeblendet.` : 'Heute ist nichts Schweres dabei.'
  }
  const leicht = new URLSearchParams(location.search).has('leicht')
  $('leicht').checked = leicht; if (leicht) zeige(true)
  $('leicht').addEventListener('change', e => { still(); zeige(e.target.checked); history.replaceState(null, '', location.pathname + (e.target.checked ? '?leicht=1' : '') + location.hash) })

  // Vorlesen nur mit Stimmen, die auf dem Gerät liegen: So geht kein Text an fremde Server.
  const stimme = () => window.speechSynthesis?.getVoices().find(v => v.lang.startsWith('de') && v.localService)
  const pruefe = () => { $('vorlesen').hidden = !stimme() }
  const zustand = an => { $('vorlesen').setAttribute('aria-pressed', an); $('vorlesentext').textContent = an ? 'Stopp' : 'Vorlesen' }
  const still = () => { window.speechSynthesis?.cancel(); zustand(false) }
  const stumm = () => GEM.toast('Vorlesen klappt in diesem Browser gerade nicht.')
  const lies = () => {
    let los = false
    const texte = [$('kurz'), ...da().flatMap(a => [...a.querySelectorAll('[data-lies]')])].map(e => e.textContent)
    texte.forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(t)
      u.voice = stimme(); u.lang = 'de-DE'
      u.onstart = () => { los = true }
      if (i === texte.length - 1) u.onend = () => { still(); if (!los) stumm() }
      u.onerror = e => { if (!/cancel|interrupt/.test(e.error)) { still(); stumm() } }
      speechSynthesis.speak(u)
    })
    zustand(true)
  }
  $('vorlesen').addEventListener('click', () => { const an = $('vorlesen').getAttribute('aria-pressed') === 'true'; still(); if (!an) lies() })
  window.speechSynthesis?.addEventListener?.('voiceschanged', pruefe)
  pruefe()
  addEventListener('pagehide', still)

  $('meldungen').addEventListener('click', async e => {
    const id = e.target.closest('[data-link]')?.dataset.link
    if (!id) return
    const url = `${location.origin}/nachrichten/${$('main').dataset.datum}.html#${id}`
    try { await navigator.clipboard.writeText(url); GEM.toast('Link kopiert', { icon: 'check' }) } catch { GEM.toast(url, { time: 12000 }) }
  })

  fetch('/nachrichten/archiv/index.json', { cache: 'no-cache' }).then(r => r.json()).then(tage => {
    // Der Dialog entsteht erst mit Inhalt, GEM ergänzt dann Suchfeld und Tastenkürzel.
    const archiv = Object.assign(document.createElement('dialog'), { id: 'archiv', ariaLabel: 'Archiv durchsuchen' })
    archiv.setAttribute('gem', 'palette')
    archiv.innerHTML = tage.flatMap(x => x.meldungen.map(([id, titel]) => `<a href="/nachrichten/${esc(x.datum)}.html#${esc(id)}">${esc(titel)} <small>${esc(tag(x.datum))}</small></a>`)).join('')
    document.body.append(archiv)
    $('zumarchiv').hidden = false
  }).catch(() => {})

  const alt = Math.round((new Date().setHours(0, 0, 0, 0) - new Date($('main').dataset.datum + 'T00:00')) / 864e5)
  if (alt > 1 && location.pathname.endsWith('/nachrichten.html')) $('dauer').textContent += ` · Seit ${alt} Tagen gibt es nichts Neues, das hier ist die letzte Ausgabe.`
})()
