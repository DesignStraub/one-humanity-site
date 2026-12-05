import math, sys, os
OUT = sys.argv[1]
HEAD = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', Arial, sans-serif">
  <title>{title}</title>
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#fbfbfd"/><stop offset="1" stop-color="#ececf0"/></radialGradient>
    <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e6eb"/></linearGradient>
    <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcdce2"/></linearGradient>
    <linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3c"/><stop offset="1" stop-color="#111113"/></linearGradient>
    <linearGradient id="kl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#48484a"/><stop offset="1" stop-color="#151517"/></linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d8de"/><stop offset="1" stop-color="#b8b8c0"/></linearGradient>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000" flood-opacity=".14"/></filter>
    {extra}
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
'''
def svg(name, title, body, extra=''):
    open(os.path.join(OUT, name), 'w').write(HEAD.format(title=title, extra=extra) + body + '\n</svg>\n')
def shadow(cx, cy, rx, ry, o=.18):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#000" opacity="{o}" filter="url(#blur)"/>'

# ---------------------------------------------------------------- sprint
def wheel(cx, cy, r):
    spokes = ''.join(f'<path d="M{cx} {cy} L{cx+r*.62*math.cos(a):.1f} {cy+r*.62*math.sin(a):.1f}" stroke="#d8d8de" stroke-width="{r*.16:.1f}" stroke-linecap="round"/>' for a in [i*2*math.pi/5 - math.pi/2 for i in range(5)])
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#k)"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*.7:.1f}" fill="#2c2c2e"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*.66:.1f}" fill="none" stroke="#8e8e93" stroke-width="3"/>'
            + spokes +
            f'<circle cx="{cx}" cy="{cy}" r="{r*.14:.1f}" fill="#8e8e93"/>')
car = '''
  <g fill="#d9d9df">
    <rect x="70" y="330" width="90" height="250"/><rect x="170" y="280" width="70" height="300"/><rect x="250" y="360" width="110" height="220"/>
    <rect x="850" y="300" width="80" height="280"/><rect x="940" y="250" width="70" height="330"/><rect x="1020" y="350" width="120" height="230"/>
  </g>
  <g fill="#ececf0"><rect x="186" y="300" width="14" height="18"/><rect x="210" y="300" width="14" height="18"/><rect x="186" y="336" width="14" height="18"/><rect x="956" y="272" width="14" height="18"/><rect x="980" y="272" width="14" height="18"/><rect x="956" y="308" width="14" height="18"/></g>
  <path d="M0 580 H1200 V900 H0 Z" fill="#e3e3e8"/>
  <path d="M0 580 H1200" stroke="#d1d1d6" stroke-width="3"/>
  <g fill="#fff" opacity=".9"><path d="M60 760 h150 l-10 16 h-150z"/><path d="M380 760 h150 l-10 16 h-150z"/><path d="M700 760 h150 l-10 16 h-150z"/><path d="M1020 760 h150 l-10 16 h-150z"/></g>
  <g stroke="#1d1d1f" stroke-linecap="round" opacity=".16"><path d="M40 470 H220" stroke-width="7"/><path d="M80 520 H250" stroke-width="5"/><path d="M30 420 H170" stroke-width="4"/></g>
  <ellipse cx="640" cy="664" rx="420" ry="30" fill="#8e8e93" opacity=".35" filter="url(#blur2)"/>
  ''' + shadow(640, 668, 420, 26, .3) + '''
  <path d="M248 612 C246 580 258 548 300 534 L452 500 C520 446 590 418 690 414 L800 414 C880 418 930 448 990 498 L1052 512 C1086 520 1104 548 1104 590 L1104 612 C1104 630 1092 640 1074 640 L276 640 C258 640 248 630 248 612 Z" fill="url(#w)"/>
  <path d="M470 504 C540 456 604 434 690 432 L796 432 C860 436 902 460 946 500 Z" fill="url(#k)"/>
  <path d="M716 432 L702 504" stroke="#f5f5f7" stroke-width="10"/>
  <path d="M480 500 C540 470 600 456 640 452" stroke="#8e8e93" stroke-width="4" fill="none" opacity=".6"/>
  <path d="M300 560 C500 548 800 548 1060 560" stroke="#1d1d1f" stroke-opacity=".08" stroke-width="3" fill="none"/>
  <path d="M700 512 L700 620" stroke="#1d1d1f" stroke-opacity=".08" stroke-width="3"/>
  <rect x="760" y="530" width="44" height="8" rx="4" fill="#1d1d1f" opacity=".35"/>
  <path d="M990 516 C1030 520 1066 528 1086 540 L1086 556 C1060 548 1020 542 986 540 Z" fill="#1d1d1f"/>
  <path d="M996 524 L1074 538" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M252 560 L300 552 L300 576 L252 584 Z" fill="#1d1d1f" opacity=".75"/>
  <path d="M1040 620 H1104 V640 H1040 Z" fill="#1d1d1f" opacity=".85"/>
  <path d="M300 640 H1040" stroke="#1d1d1f" stroke-width="10" opacity=".9"/>
''' + wheel(420, 636, 64) + wheel(930, 636, 64)
svg('art-sprint.svg', 'Drawing of Need for Geschwindigkeit: a low white sports car racing along a night street past city blocks, with speed lines behind it', car)

# ---------------------------------------------------------------- pfandpanik
def bottle(x, y, rot, s=1.0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            '<ellipse cx="0" cy="40" rx="26" ry="8" fill="#000" opacity=".12"/>'
            '<path d="M-20 -14 C-20 -30 -9 -36 -8 -50 V-66 H8 V-50 C9 -36 20 -30 20 -14 V36 C20 42 16 44 10 44 H-10 C-16 44 -20 42 -20 36 Z" fill="url(#wl)" stroke="#1d1d1f" stroke-width="4"/>'
            '<rect x="-20" y="2" width="40" height="18" fill="#1d1d1f"/>'
            '<rect x="-10" y="-76" width="20" height="12" rx="3" fill="#1d1d1f"/>'
            '<path d="M-11 -22 V30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/></g>')
def pigeon(x, y, flip=1, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({flip*s} {s})">'
            '<ellipse cx="0" cy="44" rx="46" ry="9" fill="#000" opacity=".1"/>'
            '<path d="M-52 -2 C-30 -30 20 -34 40 -14 C52 -2 46 24 20 30 C-10 36 -36 26 -52 -2 Z" fill="url(#kl)"/>'
            '<path d="M-52 -2 L-84 -14 L-74 10 Z" fill="#1d1d1f"/>'
            '<path d="M-20 -6 C0 -18 22 -14 28 4" fill="none" stroke="#8e8e93" stroke-width="5" stroke-linecap="round"/>'
            '<circle cx="44" cy="-26" r="20" fill="#2c2c2e"/>'
            '<path d="M62 -28 L80 -22 L62 -18 Z" fill="#8e8e93"/>'
            '<circle cx="50" cy="-30" r="5" fill="#fff"/><circle cx="51" cy="-30" r="2.4" fill="#1d1d1f"/>'
            '<path d="M-2 30 V44 M14 30 V44" stroke="#8e8e93" stroke-width="5" stroke-linecap="round"/></g>')
cob = ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="70" rx="14" fill="#fff" opacity=".55"/>'
              for row, y in enumerate(range(20, 900, 84))
              for x, w in [(xx + (40 if row % 2 else 0), 120) for xx in range(-60, 1200, 132)])
pf = cob + shadow(600, 690, 160, 26, .25) + '''
  <path d="M500 520 C500 470 540 448 600 448 C660 448 700 470 700 520 L712 660 C712 682 696 692 676 692 L524 692 C504 692 488 682 488 660 Z" fill="url(#k)"/>
  <path d="M600 470 V690" stroke="#48484a" stroke-width="4"/>
  <circle cx="584" cy="540" r="7" fill="#8e8e93"/><circle cx="584" cy="590" r="7" fill="#8e8e93"/>
  <path d="M488 560 C452 580 440 620 452 652" stroke="url(#k)" stroke-width="40" stroke-linecap="round" fill="none"/>
  <path d="M712 560 C750 572 770 600 772 632" stroke="url(#k)" stroke-width="40" stroke-linecap="round" fill="none"/>
''' + bottle(782, 650, 18, .8) + '''
  <circle cx="600" cy="392" r="92" fill="url(#w)"/>
  <path d="M520 428 C530 500 670 500 680 428 C660 470 540 470 520 428 Z" fill="#c7c7cc"/>
  <path d="M532 440 C560 486 640 486 668 440 C650 520 550 520 532 440 Z" fill="#8e8e93"/>
  <circle cx="566" cy="396" r="10" fill="#1d1d1f"/><circle cx="634" cy="396" r="10" fill="#1d1d1f"/>
  <circle cx="569" cy="392" r="3" fill="#fff"/><circle cx="637" cy="392" r="3" fill="#fff"/>
  <ellipse cx="600" cy="424" rx="14" ry="10" fill="#d1d1d6"/>
  <path d="M506 370 C506 290 694 290 694 370 Z" fill="url(#k)"/>
  <rect x="500" y="356" width="200" height="34" rx="14" fill="#2c2c2e"/>
  <path d="M520 372 H680" stroke="#48484a" stroke-width="4" stroke-dasharray="10 8"/>
  <circle cx="600" cy="290" r="14" fill="#2c2c2e"/>
  <path d="M532 300 L540 222 L572 262 L600 206 L628 262 L660 222 L668 300 Z" fill="url(#w)" stroke="#1d1d1f" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="540" cy="222" r="9" fill="#1d1d1f"/><circle cx="600" cy="206" r="9" fill="#1d1d1f"/><circle cx="660" cy="222" r="9" fill="#1d1d1f"/>
  <circle cx="600" cy="272" r="9" fill="#c7c7cc" stroke="#1d1d1f" stroke-width="3"/>
''' + bottle(330, 560, -22) + bottle(400, 770, 28, .9) + bottle(860, 430, 14, .9) + bottle(250, 360, 40, .8) + bottle(980, 700, -12) + bottle(760, 800, -40, .85) + bottle(470, 230, 18, .7) + \
     pigeon(230, 200, 1, .9) + pigeon(960, 240, -1, .95) + pigeon(1010, 520, -1, .8) + pigeon(190, 640, 1, .75)
svg('art-pfandpanik.svg', 'Drawing of Pfandpanik Aachen: a bearded character with a crown on his beanie on the cobblestones, surrounded by deposit bottles and pigeons', pf)

# ---------------------------------------------------------------- kometen
def mammal(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="34" rx="22" ry="6" fill="#000" opacity=".12"/>'
            '<circle cx="-12" cy="-58" r="8" fill="#3a3a3c"/><circle cx="12" cy="-58" r="8" fill="#3a3a3c"/>'
            '<circle cx="0" cy="-44" r="18" fill="url(#k)"/><rect x="-16" y="-26" width="32" height="44" rx="12" fill="url(#k)"/>'
            '<rect x="-14" y="14" width="10" height="20" rx="4" fill="#1d1d1f"/><rect x="4" y="14" width="10" height="20" rx="4" fill="#1d1d1f"/>'
            '<path d="M18 -16 L30 -40" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/></g>')
def alien(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="34" rx="22" ry="6" fill="#000" opacity=".12"/>'
            '<path d="M0 -62 V-76" stroke="#8e8e93" stroke-width="4"/><circle cx="0" cy="-80" r="6" fill="#8e8e93"/>'
            '<ellipse cx="0" cy="-44" rx="20" ry="18" fill="url(#g)"/><ellipse cx="-7" cy="-46" rx="5" ry="7" fill="#1d1d1f"/><ellipse cx="7" cy="-46" rx="5" ry="7" fill="#1d1d1f"/>'
            '<rect x="-15" y="-26" width="30" height="44" rx="12" fill="url(#g)"/>'
            '<rect x="-13" y="14" width="10" height="20" rx="4" fill="#8e8e93"/><rect x="3" y="14" width="10" height="20" rx="4" fill="#8e8e93"/></g>')
def plant(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="34" rx="22" ry="6" fill="#000" opacity=".12"/>'
            '<path d="M0 -40 C-30 -60 -30 -90 0 -96 C30 -90 30 -60 0 -40 Z" fill="#fff" stroke="#1d1d1f" stroke-width="4"/>'
            '<path d="M0 -44 V-90" stroke="#1d1d1f" stroke-width="3"/>'
            '<rect x="-14" y="-40" width="28" height="58" rx="12" fill="#fff" stroke="#1d1d1f" stroke-width="4"/>'
            '<path d="M-8 18 V34 M8 18 V34" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/></g>')
stars = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#1d1d1f" opacity=".25"/>' for x, y, r in [(150,120,3),(260,210,2.5),(420,110,2),(520,190,3),(1020,110,3),(1100,220,2),(960,250,2.5),(90,250,2),(700,90,2)])
km = stars + '''
  <linearGradient id="tail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d1d1f" stop-opacity="0"/><stop offset="1" stop-color="#1d1d1f" stop-opacity=".55"/></linearGradient>
  <path d="M560 90 L880 196 L876 214 Z" fill="url(#tail)"/>
  <circle cx="886" cy="206" r="20" fill="#1d1d1f"/><circle cx="880" cy="200" r="7" fill="#fff" opacity=".6"/>
  <path d="M0 600 C200 560 420 556 600 574 C800 594 1000 560 1200 570 V900 H0 Z" fill="#dedee4"/>
  <path d="M0 650 C260 620 520 640 700 660 C900 680 1060 650 1200 640 V900 H0 Z" fill="#e8e8ed"/>
  ''' + shadow(290, 588, 150, 16, .2) + shadow(600, 590, 130, 16, .2) + shadow(910, 588, 140, 16, .2) + '''
  <rect x="190" y="440" width="200" height="146" fill="url(#w)"/>
  <path d="M168 452 L290 316 L412 452 Z" fill="url(#k)"/>
  <g stroke="#48484a" stroke-width="3"><path d="M214 424 L290 340 M250 448 L310 374 M330 448 L366 406 M190 440 L230 400"/></g>
  <rect x="268" y="506" width="44" height="80" rx="22" fill="#1d1d1f"/>
  <rect x="212" y="476" width="34" height="30" rx="4" fill="#1d1d1f" opacity=".75"/><rect x="334" y="476" width="34" height="30" rx="4" fill="#1d1d1f" opacity=".75"/>
  <rect x="540" y="430" width="120" height="156" rx="8" fill="#8e8e93"/>
  <path d="M556 446 V570 M580 446 V570 M620 446 V570 M644 446 V570" stroke="#6e6e73" stroke-width="3"/>
  <circle cx="530" cy="390" r="70" fill="url(#k)"/><circle cx="670" cy="390" r="70" fill="url(#k)"/><circle cx="600" cy="340" r="88" fill="url(#k)"/>
  <circle cx="570" cy="310" r="18" fill="#48484a"/><circle cx="640" cy="360" r="12" fill="#48484a"/><circle cx="520" cy="380" r="10" fill="#48484a"/>
  <rect x="580" y="514" width="40" height="72" rx="20" fill="#1d1d1f"/>
  <rect x="810" y="450" width="200" height="136" fill="url(#w)"/>
  <path d="M810 452 A100 100 0 0 1 1010 452 Z" fill="url(#g)"/>
  <path d="M900 356 L930 356 L922 452 L908 452 Z" fill="#1d1d1f" opacity=".7"/>
  <rect x="890" y="512" width="40" height="74" rx="4" fill="#1d1d1f"/>
  <path d="M840 480 H990" stroke="#1d1d1f" stroke-opacity=".12" stroke-width="3"/>
  <g stroke="#1d1d1f" stroke-width="4"><path d="M290 318 V262"/><path d="M600 252 V214"/><path d="M970 384 V330"/></g>
  <g fill="#1d1d1f"><path d="M292 262 h30 l-7 10 7 10 h-30z"/><path d="M602 214 h30 l-7 10 7 10 h-30z"/><path d="M972 330 h30 l-7 10 7 10 h-30z"/></g>
''' + mammal(200, 720) + mammal(280, 780, .9) + mammal(350, 700, .85) + plant(560, 740, .95) + plant(650, 790, .85) + alien(860, 720) + alien(940, 780, .9) + '''
  <g transform="translate(1060 690)"><ellipse cx="0" cy="70" rx="40" ry="8" fill="#000" opacity=".1"/><ellipse rx="66" ry="18" fill="url(#k)"/><path d="M-30 -8 A30 26 0 0 1 30 -8 Z" fill="url(#g)"/><g fill="#fff"><circle cx="-36" cy="4" r="4"/><circle cx="0" cy="8" r="4"/><circle cx="36" cy="4" r="4"/></g></g>
'''
svg('art-kometen.svg', 'Drawing of Kometen &amp; Kronen: a comet over three bases – a thatched hut, a tree house and a dome – with mammals, living plants and aliens on the meadow and a flying saucer', km)

# ---------------------------------------------------------------- ringwheel
def rotor(cx, cy):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="150" ry="58" fill="#c7c7cc" opacity=".35"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="150" ry="58" fill="none" stroke="url(#k)" stroke-width="24"/>'
            f'<ellipse cx="{cx}" cy="{cy-6}" rx="150" ry="58" fill="none" stroke="#48484a" stroke-width="4" opacity=".6"/>'
            f'<path d="M{cx-128} {cy+10} L{cx+128} {cy-10}" stroke="#1d1d1f" stroke-width="7" stroke-linecap="round" opacity=".5"/>'
            f'<rect x="{cx-15}" y="{cy-36}" width="30" height="40" rx="8" fill="url(#k)"/>'
            f'<ellipse cx="{cx}" cy="{cy-36}" rx="15" ry="6" fill="#48484a"/>')
def arm(x1, y1, x2, y2):
    return f'<path d="M{x1} {y1} L{x2} {y2}" stroke="url(#w)" stroke-width="26" stroke-linecap="round"/><path d="M{x1} {y1} L{x2} {y2}" stroke="#1d1d1f" stroke-opacity=".08" stroke-width="26" stroke-linecap="round" transform="translate(0 6)"/>'
rw = '''
  <g stroke="#1d1d1f" stroke-opacity=".06" stroke-width="2">''' + ''.join(f'<path d="M0 {560+i*60} L1200 {470+i*60}"/>' for i in range(7)) + ''.join(f'<path d="M{100+i*170} 900 L{360+i*120} 470"/>' for i in range(8)) + '''</g>
  ''' + shadow(620, 700, 360, 50, .2) + rotor(380, 330) + rotor(830, 290) + \
  arm(540, 460, 400, 352) + arm(700, 430, 812, 316) + '''
  <path d="M480 440 C480 410 520 396 600 392 L760 388 C820 388 850 410 850 440 L840 520 C836 548 800 560 760 562 L560 570 C510 572 486 556 482 528 Z" fill="url(#w)" filter="url(#s)"/>
  <path d="M520 430 C560 418 700 412 800 418" stroke="#1d1d1f" stroke-opacity=".1" stroke-width="4" fill="none"/>
  <rect x="610" y="440" width="120" height="44" rx="14" fill="url(#k)"/>
  <circle cx="640" cy="462" r="9" fill="#8e8e93"/><rect x="664" y="456" width="48" height="12" rx="6" fill="#48484a"/>
  <path d="M760 540 L850 500" stroke="#1d1d1f" stroke-opacity=".1" stroke-width="4"/>
  ''' + arm(530, 540, 420, 630) + arm(800, 530, 880, 600) + rotor(410, 650) + rotor(880, 610)
svg('art-ringwheel.svg', 'Drawing of the Ringwheel drone: a narrow body with four arms, each carrying a propeller inside a ring', rw)

# ---------------------------------------------------------------- glidesplit
def half(cx, cy, rot, accent):
    keys = ''
    for j in range(3):
        for i in range(6):
            x = -174 + i * 58; y = -94 + j * 58 + (abs(2.5 - i) * -4 if True else 0)
            fill = '#8e8e93' if (accent and j == 1 and i in (2, 3)) else 'url(#k)'
            keys += f'<rect x="{x}" y="{y:.0f}" width="50" height="50" rx="10" fill="{fill}"/><rect x="{x+6}" y="{y+5:.0f}" width="38" height="10" rx="5" fill="#fff" opacity=".08"/>'
    return (f'<g transform="translate({cx} {cy}) rotate({rot})">'
            + shadow(0, 210, 220, 26, .22) +
            '<path d="M-98 70 C-98 40 -60 26 0 26 C60 26 98 40 98 70 L112 210 C112 262 64 286 0 286 C-64 286 -112 262 -112 210 Z" fill="url(#w)" filter="url(#s)"/>'
            '<path d="M-70 92 C-30 74 30 74 70 92" fill="none" stroke="#1d1d1f" stroke-opacity=".1" stroke-width="4"/>'
            '<rect x="-8" y="96" width="16" height="44" rx="8" fill="url(#k)"/>'
            '<path d="M0 150 V260" stroke="#1d1d1f" stroke-opacity=".06" stroke-width="3"/>'
            '<rect x="-200" y="-120" width="400" height="216" rx="26" fill="url(#w)" filter="url(#s)"/>'
            '<rect x="-200" y="80" width="400" height="16" rx="8" fill="#d8d8de"/>'
            + keys + '</g>')
gs = half(345, 400, -7, False) + half(855, 400, 7, True) + '''
  <path d="M520 470 C580 520 620 520 680 470" fill="none" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round" opacity=".7"/>
'''
svg('art-glidesplit.svg', 'Drawing of the GlideSplit: two angled keyboard halves, each with a mouse grip at the back, joined by a cable', gs)

# ---------------------------------------------------------------- lifebar stand
HEART = 'M20 28c0-5.5 4.5-10 10-10 3.1 0 6 1.5 7.9 4 1.9-2.5 4.8-4 7.9-4 5.5 0 10 4.5 10 10 0 11.8-18.1 19.4-18.1 19.4S20 39.8 20 28z'
ls = shadow(610, 660, 470, 34, .26) + f'''
  <path d="M1000 300 L1090 270 L1110 610 L1020 650 Z" fill="url(#wl)"/>
  <path d="M230 330 L320 300 L1090 270 L1000 300 Z" fill="#f2f2f5"/>
  <path d="M230 330 L1000 300 L1020 650 L180 660 Z" fill="url(#k)"/>
  <path d="M232 334 L998 304" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
  <path d="M284 400 L770 384 L776 560 L282 574 Z" fill="#1c1c1e"/>
  <path d="M284 400 L770 384 L776 560 L282 574 Z" fill="none" stroke="#48484a" stroke-width="3"/>
  <g transform="translate(316 410) skewY(-1.8)">
    <text x="0" y="96" font-size="82" font-weight="700" fill="#fff" letter-spacing="-3">16:29</text>
    <rect x="4" y="122" width="170" height="12" rx="6" fill="#fff" opacity=".45"/>
    <rect x="300" y="26" width="130" height="12" rx="6" fill="#fff" opacity=".75"/>
    <rect x="270" y="54" width="160" height="12" rx="6" fill="#fff" opacity=".45"/>
    <rect x="310" y="82" width="120" height="12" rx="6" fill="#fff" opacity=".3"/>
    <rect x="270" y="122" width="160" height="10" rx="5" fill="#fff" opacity=".18"/><rect x="270" y="122" width="96" height="10" rx="5" fill="#fff" opacity=".7"/>
  </g>
  <path transform="translate(790 340) scale(4.6)" d="{HEART}" fill="#fff"/>
'''
svg('art-lifebar-stand.svg', 'Drawing of the LifeBar stand: a wedge-shaped stand with the bar display showing the time and the world heart on its front', ls)

# ---------------------------------------------------------------- trash holder
def clamp(cx, edge):
    # a C-clamp around the front edge of the table top: top jaw, body, bottom jaw, screw
    x = cx - 34
    return (f'<g>'
            f'<path d="M{x} {edge-34} L{x+68} {edge-44} L{x+68} {edge+6} L{x} {edge+16} Z" fill="#2c2c2e"/>'
            f'<rect x="{x}" y="{edge-6}" width="68" height="116" rx="8" fill="url(#k)"/>'
            f'<rect x="{x+8}" y="{edge+96}" width="52" height="16" rx="6" fill="#48484a"/>'
            f'<rect x="{cx-7}" y="{edge+112}" width="14" height="30" fill="#8e8e93"/>'
            f'<rect x="{cx-26}" y="{edge+138}" width="52" height="18" rx="8" fill="url(#g)"/>'
            f'<path transform="translate({cx-55} {edge+20}) scale(1.5)" d="{HEART}" fill="#fff" opacity=".9"/></g>')
tr = shadow(640, 790, 420, 40, .16) + '''
  <path d="M40 300 L820 170 L1160 300 L380 470 Z" fill="url(#w)" filter="url(#s)"/>
  <path d="M40 300 L380 470 L380 504 L40 334 Z" fill="#d8d8de"/>
  <path d="M380 470 L1160 300 L1160 334 L380 504 Z" fill="#c7c7cc"/>
  <g stroke="#1d1d1f" stroke-opacity=".05" stroke-width="3"><path d="M120 300 L840 184"/><path d="M220 330 L920 210"/><path d="M320 370 L1010 240"/><path d="M420 410 L1090 270"/></g>
  <path d="M450 592 L890 496 L1000 640 L560 736 Z" fill="#c7c7cc" opacity=".25"/>
  <path d="M560 736 C600 830 950 760 1000 640" fill="#d8d8de" opacity=".55"/>
  <path d="M610 744 C660 800 910 760 975 666" fill="none" stroke="#1d1d1f" stroke-opacity=".08" stroke-width="4"/>
  <path d="M450 592 L890 496 L1000 640 L560 736 Z" fill="none" stroke="url(#k)" stroke-width="20" stroke-linejoin="round"/>
  <path d="M450 592 V570 M890 496 V474" stroke="url(#k)" stroke-width="20" stroke-linecap="round"/>
''' + clamp(450, 457) + clamp(890, 361)
svg('art-trash.svg', 'Drawing of the yellow-bag holder: two clamps under a table top hold a pull-out frame with the bag hanging in it', tr)

# ---------------------------------------------------------------- nixie
def tube(x, d):
    mesh = ''.join(f'<path d="M{x+18} {340+i*18} H{x+132}" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>' for i in range(12))
    return (f'<rect x="{x}" y="320" width="150" height="250" rx="66" fill="#1c1c1e"/>' + mesh +
            f'<text x="{x+75}" y="500" text-anchor="middle" font-size="140" font-weight="500" fill="#fff">{d}</text>'
            f'<rect x="{x}" y="320" width="150" height="250" rx="66" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="4"/>'
            f'<path d="M{x+26} 380 C{x+24} 350 {x+40} 336 {x+62} 332" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round" fill="none"/>'
            f'<rect x="{x+20}" y="570" width="110" height="20" rx="6" fill="#3a3a3c"/>')
nx = shadow(600, 640, 470, 30, .25) + '''
  <rect x="120" y="280" width="960" height="340" rx="22" fill="url(#kl)" filter="url(#s)"/>
  <g stroke="#fff" stroke-opacity=".05" stroke-width="3" fill="none"><path d="M140 330 C400 316 700 340 1060 322"/><path d="M140 400 C420 390 760 410 1060 396"/><path d="M140 560 C420 548 760 570 1060 552"/></g>
  <rect x="120" y="280" width="960" height="340" rx="22" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>
''' + tube(200, 1) + tube(390, 2) + tube(660, 4) + tube(850, 8) + '''
  <g fill="#fff" opacity=".6"><circle cx="600" cy="420" r="8"/><circle cx="600" cy="480" r="8"/></g>
'''
svg('art-nixie.svg', 'Drawing of the Nixie clock: four glass tubes on a dark wooden bar, showing the digits 1, 2, 4 and 8', nx)
print('ok')
