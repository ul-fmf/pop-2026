# Navodila za postavitev zbirke nalog

## O projektu

Pri predmetu *Programska oprema pri pouku* študentke 2. letnika pedagoške matematike na Fakulteti za matematiko in
fiziko Univerze v Ljubljani v študijskem letu 2026/27 skupaj sestavljajo spletno zbirko nalog iz srednješolske
matematike. Delo vodita predavatelj Andrej Bauer in asistentka Katja Berčič.

Načrt je naslednji:

1. Zbirko bomo pripravili z orodjem [*Jupyter Book 2*](https://jupyterbook.org). Besedilo bomo pisali v označevalnem
   jeziku [*MyST Markdown*](https://mystmd.org), formule pa v [LaTeXu](https://www.latex-project.org).
2. Zbirko bomo objavili s storitvijo [*GitHub Pages*](https://pages.github.com).
3. Skupaj bomo delali v repozitoriju [`ul-fmf/pop-2026`](https://github.com/ul-fmf/pop-2026). Vsebino veje `main`
   bodo pripravile študentke same. Pri tem se bodo naučile uporabljati [git](https://git-scm.com) in
   [GitHub](https://github.com): veje, zahteve za združitev (angl. *pull request*), preglede sprememb in zadeve
   (angl. *issues*).
4. Referenčna postavitev je vzorčna knjiga v repozitoriju
   [`andrejbauer/pop-2026-ucbenik`](https://github.com/andrejbauer/pop-2026-ucbenik). Ta repozitorij je kopija
   (angl. *fork*) skupnega repozitorija na računu Andreja Bauerja. Vzorčna knjiga ima eno samo stran s primerom formul
   in primerom naloge. Navodila opisujejo, kako smo jo naredili, da lahko študentke po istem postopku postavijo knjigo
   v skupnem repozitoriju.

O temi zbirke, virih nalog in razdelitvi dela se bomo dogovorili skupaj na predavanjih. Pozneje bomo morda vsako nalogo
povezali s cilji iz učnega načrta.

## Repozitorij

Skupni repozitorij študentk je [`ul-fmf/pop-2026`](https://github.com/ul-fmf/pop-2026). Spletna stran zbirke bo na
naslovu https://ul-fmf.github.io/pop-2026/.

## Uporaba navodil s Claudom

Navodila lahko berete same ali pa jih date Claudu, da vas vodi skozi postavitev.

**Uporabljajte Claude Code v VS Code, ne pa klepeta na claude.ai ali katere druge različice Clauda.** Claude Code vidi
datoteke v mapi repozitorija in lahko v terminalu poganja ukaze. Klepet na claude.ai tega ne zmore, zato vas skozi
postavitev ne more zanesljivo voditi.

V [*VS Code*](https://code.visualstudio.com) odprite mapo repozitorija (*File → Open Folder*), nato pa v razširitvi
*Claude Code* začnite nov pogovor. Napišite na primer: »Preberi NAVODILA.md in me korak za korakom vodi skozi
postavitev v repozitoriju ul-fmf/pop-2026.«

## Postavitev korak za korakom

Vsak korak se začne z navodilom, katere ukaze poženete ali katero datoteko ustvarite in zakaj. Sledi podrobnejša
razlaga. Ukaze vpisujete v terminal, ki ga v *VS Code* odprete z menijem *Terminal → New Terminal*. Ko imate v
*VS Code* odprto mapo repozitorija, se terminal odpre v njej.

Navodila veljajo za sistema Windows in macOS. Ukazi so v obeh sistemih večinoma enaki. Kjer se razlikujejo, jih
navajamo ločeno.

Korak 1 opravi vsaka študentka na svojem računalniku. Korake od 2 do 10 opravi ena sama študentka. Ostale počakajo,
da njene spremembe pridejo v vejo `main`, in se nato ravnajo po razdelku
[Ko je postavitev narejena](#ko-je-postavitev-narejena).

### Namestitev opreme za vse

[Python 3](https://www.python.org), git in *VS Code* že imate. Potrebujete še dve orodji.

[*uv*](https://docs.astral.sh/uv/) za vsak projekt pripravi ločeno okolje Pythona, t. i. virtualno okolje, in vanj
namesti pakete, ki jih projekt potrebuje.

V sistemu Windows poženite naslednji ukaz, da namestite uv:

```
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

V sistemu macOS poženite naslednji ukaz, da namestite uv:

```
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Ukaz prenese namestitveni program za uv in ga zažene. Podrobnosti so v
[navodilih za namestitev](https://docs.astral.sh/uv/getting-started/installation/).

[*Node.js*](https://nodejs.org) izvaja programe, napisane v JavaScriptu. Jupyter Book 2 je deloma napisan v
JavaScriptu, zato potrebuje Node.js. Poženite naslednji ukaz, da preverite, ali ga že imate:

```
node --version
```

Če ukaz izpiše številko različice, Node.js že imate. Če terminal javi, da ukaza ne pozna, namestite različico LTS s
strani https://nodejs.org.

Ko namestite nov program, zaprite in znova odprite *VS Code*. Šele nato ga terminal najde.

### Začetna postavitev (urednik)

#### 1. Repozitorij in veja

Poženite naslednji ukaz, da prenesete skupni repozitorij na svoj računalnik:

```
git clone git@github.com:ul-fmf/pop-2026.git
```

Ukaz `git clone` ustvari mapo `pop-2026` s kopijo repozitorija. Nato v *VS Code* odprite to mapo
(*File → Open Folder*) in nov terminal.

Poženite naslednji ukaz, da ustvarite svojo vejo `postavitev` in preklopite nanjo:

```
git switch -c postavitev
```

Na svoji veji delate ločeno od veje `main`. Vaše spremembe pridejo v `main` šele po pregledu, prek zahteve za združitev
(korak 10).

Pri referenčni postavitvi smo ravnali drugače: na GitHubu smo ustvarili kopijo skupnega repozitorija in
delali neposredno na njeni veji `main`.

#### 2. Okolje Pythona

Poženite naslednje ukaze, da pripravite okolje Pythona in vanj namestite Jupyter Book:

```
uv init --bare
uv add "jupyter-book>=2"
uv run jupyter-book --version
```

Ukaz `uv init --bare` ustvari datoteko `pyproject.toml` z opisom projekta in seznamom paketov, ki jih projekt
potrebuje. Ukaz `uv add` namesti Jupyter Book v mapo `.venv` in ga doda v `pyproject.toml`. Hkrati zapiše natančne
različice vseh paketov v datoteko `uv.lock`, zato imajo vse članice skupine enako okolje. Ukaz `uv run` zažene program
v okolju projekta, zato vam okolja ni treba ročno vklopiti. Zadnji ukaz izpiše različico orodja Jupyter Book. Njena številka
se mora začeti z 2.

#### 3. Datoteka `.gitignore`

Ustvarite datoteko `.gitignore` z naslednjo vsebino:

```
.venv/
_build/
```

V datoteki `.gitignore` naštejete mape, ki jim git ne sledi. Mapo `.venv` ustvari uv, mapo `_build` pa Jupyter Book.
Obe mapi lahko kadar koli ustvarite znova, zato ne sodita v repozitorij.

#### 4. Nastavitve knjige

Poženite naslednji ukaz, da ustvarite datoteko `myst.yml` z nastavitvami knjige:

```
uv run jupyter-book init
```

Ukaz vas vpraša, ali naj zažene predogled. Odgovorite `n`.

V datoteki `myst.yml` nato popravite naslov ter dodajte povezavo do repozitorija na GitHubu in kazalo:

```yaml
project:
  title: Naloge iz matematike
  github: https://github.com/ul-fmf/pop-2026
  toc:
    - file: index.md
```

Polje `toc` je kazalo knjige. Zaenkrat ima knjiga eno samo stran, `index.md`.

#### 5. Vsebina

Ustvarite datoteko `index.md`. V referenčni postavitvi ima dva razdelka: prvi prikazuje formule, drugi pa nalogo z
rešitvijo.

Formulo v besedilu zapišete med znaka `$`, izpostavljeno formulo pa med `$$` in `$$`:

```
Pitagorov izrek: $a^2 + b^2 = c^2$.

$$
x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
```

Jupyter Book 2 prikaže formule s knjižnico [*KaTeX*](https://katex.org), ki pozna večino ukazov LaTeXa za matematiko,
ne pa vseh.

Nalogo zapišete z direktivo `exercise`, rešitev pa z direktivo `solution`:

```
:::{exercise}
:label: kvadratna-enacba

Reši enačbo $x^2 - 5x + 6 = 0$.
:::

:::{solution} kvadratna-enacba
:class: dropdown

Levo stran razstavimo: $x^2 - 5x + 6 = (x - 2)(x - 3)$. Produkt je enak $0$, ko je eden izmed faktorjev enak $0$.
Rešitvi sta $x_1 = 2$ in $x_2 = 3$.
:::
```

Možnost `:label:` da nalogi ime. Rešitev se z istim imenom sklicuje na nalogo. Možnost `:class: dropdown` skrije
rešitev, dokler bralec ne klikne nanjo.

#### 6. Predogled

Poženite naslednji ukaz, da si knjigo ogledate v brskalniku:

```
uv run jupyter-book start
```

Ukaz pripravi spletno stran knjige in izpiše naslov, na katerem jo vidite v brskalniku, na primer
`http://localhost:3000`. Ko datoteko shranite, se stran v brskalniku sama osveži. Predogled ustavite s kombinacijo
tipk Ctrl+C, tudi v sistemu macOS.

#### 7. Samodejna objava

Iz referenčnega repozitorija skopirajte datoteko `.github/workflows/deploy.yml` na isto mesto v skupnem repozitoriju.

Datoteka opisuje delovni tok (angl. *workflow*) za storitev [*GitHub Actions*](https://github.com/features/actions).
Ob vsaki spremembi veje `main` GitHub na svojem strežniku pripravi spletno stran knjige in jo objavi na GitHub Pages.
Potek lahko spremljate na zavihku *Actions* v repozitoriju.

#### 8. Nastavitve na GitHubu

Na spletni strani repozitorija odprite *Settings → Pages* in pod *Source* izberite *GitHub Actions*. Korak zahteva
skrbniške pravice, zato ga v skupnem repozitoriju opravi Andrej ali Katja.

V kopiji morate storitev GitHub Actions še vklopiti na zavihku *Actions*, ker je v kopijah privzeto
izklopljena.

#### 9. Shranjevanje sprememb in zahteva za združitev

Poženite naslednje ukaze, da spremembe shranite v zgodovino repozitorija in jih pošljete na GitHub:

```
git add .gitignore pyproject.toml uv.lock myst.yml index.md .github/workflows/deploy.yml
git commit -m "Postavitev knjige"
git push -u origin postavitev
```

Ukaz `git add` izbere datoteke za shranjevanje, ukaz `git commit` jih shrani v zgodovino repozitorija, ukaz `git push`
pa pošlje vejo `postavitev` na GitHub. Enako lahko storite tudi v pogledu *Source Control* v *VS Code*.

Nato na GitHubu ustvarite zahtevo za združitev iz veje `postavitev` v vejo `main`. Ko jo sošolka pregleda in odobri,
spremembe združite z vejo `main` z gumbom *Merge pull request*. GitHub Actions nato pripravi in objavi spletno stran. Čez nekaj minut je knjiga dostopna na
naslovu https://ul-fmf.github.io/pop-2026/.

### Namestitev (vsi ostali)

Ko so spremembe iz koraka 9 v veji `main`, ostale študentke prenesejo repozitorij in pripravijo okolje. Orodja iz
 morajo biti že nameščena.

Poženite naslednji ukaz, da prenesete skupni repozitorij na svoj računalnik:

```
git clone git@github.com:ul-fmf/pop-2026.git
```

Nato v *VS Code* odprite mapo `pop-2026` (*File → Open Folder*) in nov terminal. Poženite naslednji ukaz, da
pripravite okolje Pythona:

```
uv sync
```

Ukaz `uv sync` prebere datoteki `pyproject.toml` in `uv.lock` ter v mapo `.venv` namesti natanko iste različice
paketov, kot jih ima študentka, ki je naredila postavitev. Nato si lahko knjigo ogledate s predogledom iz koraka 7.
