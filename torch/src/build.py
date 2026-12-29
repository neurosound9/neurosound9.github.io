"""Writes torch/index.html (English) and torch/{de,ru,uk}/index.html. Run: python3 torch/src/build.py"""
import html, pathlib, re, sys
sys.dont_write_bytecode = True
from texts import T, F, LANGS, NEW, ACC
ROOT = pathlib.Path(__file__).resolve().parents[1]
SITE = "https://neurosound9.github.io/torch/"
REPO = "https://github.com/neurosound9/Torch"
REL = REPO + "/releases"
V = 5  # raise with every change of css or js, otherwise browsers keep the old files
LOGO = (ROOT / "src" / "logo.svg").read_text().strip()
STRIPS = [("#ff6b6b", "KICK"), ("#ffe066", "SNARE"), ("#66d9e8", "BASS"), ("#8ce99a", "VOX"), ("#ffa64d", "GTR L"), ("#ffa64d", "GTR R"), ("#74c0fc", "KEYS"), ("#d9dadd", "ROOM")]
url = lambda code: SITE + ("" if code == "en" else code + "/")

def page(n):
    code = LANGS[n][0]
    base = "" if code == "en" else "../"
    t = {k: v[n].replace("{rel}", REL).replace("{repo}", REPO) for k, v in T.items()}
    a = lambda k: html.escape(t[k], quote=True)
    manual = REPO + "/blob/main/docs/" + ("MANUAL.ru.md" if code in ("ru", "uk") else "MANUAL.md")
    langs = "".join(f'<a href="{base + ("" if c == "en" else c + "/") or "./"}" hreflang="{c}" lang="{c}" title="{name}"{" aria-current=true" if c == code else ""}>{short}</a>' for c, short, name in LANGS)
    alts = "".join(f'<link rel="alternate" hreflang="{c}" href="{url(c)}">' for c, _, _ in LANGS) + f'<link rel="alternate" hreflang="x-default" href="{SITE}">'
    strip = lambda c, name: f'<div class="strip" style="--c:{c}"><div class="fd" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70" aria-label="{a("fader")}: {name}" style="--v:70"><i class="fill"></i><i class="mt"></i><i class="cap"></i></div><div class="db">0.0</div><div class="nm">{name}</div></div>'
    desk = lambda me, other: f'''<div class="desk" role="group" aria-label="{a(me)}"><div class="dh"><span class="who">{t[me]}</span><div class="mode"><button type="button" aria-pressed="true">FULL COOP</button><button type="button" aria-pressed="false">SOLO VIEW</button></div></div>
<div class="tr"><button class="pl" type="button" aria-pressed="false" aria-label="{a("play")}"></button><span class="pos">009.1</span></div>
<div class="pager"><button type="button" aria-label="{a("prev")}">‹</button><span class="range">1–4</span><button type="button" aria-label="{a("next")}">›</button></div>
<div class="view"><div class="strips">{"".join(strip(*s) for s in STRIPS)}</div></div>
<div class="ghost" aria-hidden="true"><svg viewBox="0 0 18 20"><path d="M1 1l15 9-7 1.5L5.5 18z"/></svg><span><i>{t[other]}</i></span></div></div>'''
    rows = [("Pro Tools", 10, ".ptx", "i_pt"), ("Reaper", 0, ".rpp", "i_re"), ("Ableton Live", 0, ".als", "i_al"), ("Studio One", 0, ".song", "i_so"), ("FL Studio", 12, ".flp, .zip", "i_fl"), ("Cubase", 14, ".dawproject", "i_cu")]
    table = "".join(f'<tr><th scope="row">{p + (" " + t["i_v"].format(v) if v else "")}</th><td><code>{f}</code></td><td>{t[k]}</td></tr>' for p, v, f, k in rows)
    li = lambda keys: "".join(f"<li>{t[k]}</li>" for k in keys)
    steps = lambda keys: '<ol class="steps">' + "".join(f"<li><span>{t[k]}</span></li>" for k in keys) + "</ol>"
    w = NEW.get(code)
    group = lambda h, items: f'<div class="grp"><h3>{h[n]}</h3><dl>' + "".join(f"<div><dt>{q[n]}</dt><dd>{d[n]}</dd></div>" for q, d in items) + "</dl></div>"
    acc = lambda key, title, body: f'<details class="acc" id="{key}"><summary>{title}</summary><div>{body}</div></details>'
    net = f'''<div class="conn">{steps(("c_1", "c_2", "c_3"))}
<div class="net"><svg viewBox="0 0 400 222" role="img" aria-label="{a("d_direct")}. {a("d_alt")}: {a("d_relay")}."><path class="rl" d="M50 84V176H138M262 176H350V84"/><path class="dl" d="M104 57H296"/><rect class="bx" x="2" y="30" width="96" height="54" rx="9"/><rect class="bx" x="302" y="30" width="96" height="54" rx="9"/><rect class="bx" x="142" y="154" width="116" height="44" rx="9"/><g text-anchor="middle"><text x="50" y="61.5">{t["d_host"]}</text><text x="350" y="61.5">{t["d_guest"]}</text><text x="200" y="180.5">{t["d_relay"]}</text><text class="s" x="200" y="40" style="fill:#ffa64d">{t["d_direct"]}</text><text class="s" x="200" y="140">{t["d_alt"]}</text></g></svg><p class="fine">{t["d_cap"]}</p></div></div>'''
    imports = f'''<div class="tbl"><table><thead><tr><th scope="col">{t["i_c1"]}</th><th scope="col">{t["i_c2"]}</th><th scope="col">{t["i_c3"]}</th></tr></thead><tbody>{table}</tbody></table></div><p class="out">{t["i_out"]}</p>'''
    cta = lambda label: f'<div class="cta"><a class="btn main" href="{REL}">{label}</a><a class="btn" href="{manual}">{t["manual"]}</a><a class="btn" href="{REPO}">{t["source"]}</a></div>'
    together = f'''<section id="together"><div class="w"><h2>{t["t_h"]}</h2><p class="intro">{t["t_p"]}</p>
<div class="desks" data-play="{a("play")}" data-stop="{a("stop")}">{desk("you", "mate")}
{desk("mate", "you")}</div><p class="fine">{t["demo_note"]}</p></div></section>'''
    shot = f'''<div class="w"><figure class="shot"><a href="{base}img/edit-mixer.webp"><picture><source media="(max-width:600px)" srcset="{base}img/edit-mixer-phone.webp" width="1010" height="1006"><img src="{base}img/edit-mixer.webp" width="1915" height="1006" alt="{a("shotalt")}"></picture></a><figcaption>{t["shotcap"]}</figcaption></figure></div>'''
    if w:
        nav = w["nav"]
        hero = f'''<div><p class="badge">{w["badge"]}</p><h1>{t["h1"]}</h1>
<p class="lead">{t["lead"]}</p>
{cta(w["download"])}
<p class="meta">{w["meta"]}</p></div>'''
        cards = "".join(f'<article class="card"><p class="tag">{tag}</p><h3>{h}</h3><p>{p}</p></article>' for tag, h, p in w["cards"])
        blocks = acc("connect", w["connect"], f'<p class="intro">{t["c_p"]}</p>{net}')
        blocks += "".join(acc(key, title, "<ul>" + "".join(f"<li>{x}</li>" for x in lines) + "</ul>" + "".join(group(*F[i]) for i in nums)) for key, title, lines, nums in w["acc"])
        blocks += acc("import", w["import"], f'<p class="intro">{t["i_p"]}</p>{imports}')
        body = f'''<section id="why"><div class="w"><h2>{w["why_h"]}</h2><p class="intro">{w["why_p"]}</p><div class="cards">{cards}</div></div></section>
{together}
<section id="features"><div class="w"><h2>{w["all_h"]}</h2><p class="intro">{w["all_p"]}</p>
{blocks}</div></section>
<section id="start"><div class="w"><h2>{w["start_h"]}</h2><p class="intro">{w["start_p"]}</p><p class="notice">{w["smartscreen"]}</p>
{acc("know", w["know"], "<ul>" + li(("s_3", "s_need4", "s_know1", "s_know3", "s_know4")) + "</ul>")}
{cta(w["download"])}</div></section>'''
    else:
        nav = [(k, t["n_" + k]) for k in ("together", "connect", "features", "import", "start")]
        hero = f'''<div><h1>{t["h1"]}</h1>
<p class="lead">{t["lead"]}</p>
{cta(t["download"])}
<p class="meta">{t["meta"]}</p></div>'''
        blocks = acc("connect", t["c_h"], f'<p class="intro">{t["c_p"]}</p>{net}')
        blocks += "".join(acc(key, title, "<ul>" + "".join(f"<li>{x}</li>" for x in lines) + "</ul>" + "".join(group(*F[i]) for i in nums)) for (key, nums), (title, lines) in zip((("edit", [2]), ("live", [5, 0, 1]), ("mix", [3, 4, 6, 7])), ACC[code]))
        blocks += acc("import", t["i_h"], f'<p class="intro">{t["i_p"]}</p>{imports}')
        body = f'''{together}
<section id="features"><div class="w"><h2>{t["f_h"]}</h2>
{blocks}</div></section>
<section id="start"><div class="w"><h2>{t["s_h"]}</h2><div class="start"><div>{steps(("s_1", "s_2", "s_3"))}</div>
<div><h3>{t["s_need"]}</h3><ul>{li(("s_need1", "s_need2", "s_need3", "s_need4"))}</ul></div>
<div><h3>{t["s_know"]}</h3><ul>{li(("s_know1", "s_know2", "s_know3", "s_know4"))}</ul></div></div>
{cta(t["download"])}</div></section>'''
    return f'''<!DOCTYPE html>
<html lang="{code}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t["title"]}</title>
<meta name="description" content="{a("desc")}">
<link rel="canonical" href="{url(code)}">{alts}
<meta property="og:type" content="website"><meta property="og:title" content="{a("title")}"><meta property="og:description" content="{a("desc")}"><meta property="og:url" content="{url(code)}"><meta property="og:image" content="{SITE}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#131314"><link rel="icon" type="image/png" href="{base}img/icon.png">
<link rel="stylesheet" href="{base}style.css?v={V}">
</head><body>
<a class="skip" href="#main">{t["skip"]}</a>
<div class="bar"><div class="w"><a class="word" href="#main" aria-label="TORCH">TOR<i>CH</i></a>
<nav>{"".join(f'<a href="#{k}">{label}</a>' for k, label in nav)}</nav>
<div class="langs" role="group" aria-label="{a("langlabel")}">{langs}</div></div></div>
<main id="main">
<div class="hero"><div class="w">{hero}
<div class="flame">{LOGO}</div></div></div>
{shot}
{body}
</main>
<footer><div class="w"><p>{t["l_by"]} <a href="https://neurosound9.github.io/portfolio/">Vlad Rybalkin (neurosound)</a>, © 2026</p><p>{t["l_1"]}</p><p>{t["l_2"]}</p></div></footer>
<script src="{base}logo.js?v={V}"></script><script src="{base}demo.js?v={V}"></script>
</body></html>
'''

for n, (code, _, _) in enumerate(LANGS):
    out = ROOT / ("" if code == "en" else code) / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(page(n), encoding="utf-8")
