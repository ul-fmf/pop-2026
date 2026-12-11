# Navodila za Clauda

Študentke pedagoške matematike (FMF UL) skupaj pišemo spletno zbirko nalog iz srednješolske matematike v orodju
Jupyter Book 2 (MyST Markdown). Navodila za postavitev so v `NAVODILA.md`.

## Zgradba repozitorija

- `naloge/<poglavje>/`: ena mapa za vsako poglavje, npr. `naloge/enacbe/`.
- V mapi poglavja je vsak sklop nalog v svoji datoteki, npr. `naloge/enacbe/kvadratna.md`. Novega sklopa ne dodajaj v
  obstoječo datoteko, ampak zanj ustvari novo.
- Dve študentki ne pišeta hkrati v isto datoteko. Na tem temelji naš način dela z vejami (glej razdelek o gitu).
  Edina izjema je seznam virov `viri.md` (glej razdelek o virih).
- `viri.md`: seznam virov na koncu knjige, razdeljen po poglavjih.
- `naloge/<poglavje>/slike/`: slike nalog tega poglavja (glej razdelek o slikah).
- `naloge/<poglavje>/arhiv/`: opuščene ali nedokončane naloge poglavja, ki niso v knjigi (glej razdelek o arhivu).
- `arhiv/`: arhiv urednice v korenu repozitorija, npr. preizkusne naloge in zgledi. Ni v knjigi.
- `orodja/`: pomožna orodja, npr. skripta za izvoz slik iz GeoGebre.
- Imena map in datotek so kratka, z malimi črkami, brez šumnikov, besede ločimo z vezajem. So del oznak nalog.

### Kazalo

- Kazalo knjige je v `myst.yml` (polje `toc`). Poglavja vanj vpisuje urednica. Vsako poglavje ima v svoji mapi datoteko
  `index.md`, ki se začne z naslovom poglavja (npr. `# Enačbe`).
- Novega poglavja (nove mape v `naloge/` in vnosa v `myst.yml`) ne ustvarjaj sam. Če ga študentka potrebuje, naj za to
  prosi urednico.
- Sklopov ni treba vpisovati v kazalo: vsaka datoteka `.md` v mapi poglavja se v kazalu prikaže sama, po abecedi imen
  datotek. Ko je poglavje dokončano, lahko urednica vzorec zamenja s seznamom datotek v želenem vrstnem redu. Imenom
  datotek ne dodajaj številk za urejanje, ker so imena del oznak nalog.
- Vsaka datoteka sklopa se začne z naslovom (`# Kvadratne enačbe`), ki se prikaže v kazalu.

### Arhiv

Vsaka študentka skrbi za eno poglavje in ima v njem svoj arhiv, mapo `naloge/<poglavje>/arhiv/`, za opuščene ali
nedokončane naloge tega poglavja. Urednica ima svoj arhiv izven nalog, v mapi `arhiv/` v korenu repozitorija, npr. za
preizkusne naloge in zglede. Nič iz nobenega arhiva se ne sme pokazati v knjigi.

- Mapo `arhiv` ustvari študentka sama, ko jo potrebuje, neposredno v mapi svojega poglavja (npr.
  `naloge/enacbe/arhiv/`). Drugih arhivov ne ustvarjaj, npr. v mapi `slike/` ali znotraj drugega arhiva. V arhiv v
  korenu repozitorija piše le urednica.
- V arhivu veljajo ista pravila kot v mapi poglavja: vsak sklop je v svoji datoteki `.md`, slike so v podmapi
  `slike/` arhiva (`naloge/<poglavje>/arhiv/slike/` oz. `arhiv/slike/`). Tako poti do slik delujejo tudi, ko se
  naloga vrne v knjigo. Dve študentki ne pišeta hkrati v isto datoteko v arhivu.
- Arhivi se v knjigi ne pokažejo, ker vzorec v kazalu (`naloge/<poglavje>/*.md`) zajame le datoteke neposredno v
  mapi poglavja, ne pa podmap, mapa `arhiv/` v korenu pa ni v kazalu. Datotek iz arhiva zato ne vpisuj v kazalo in
  vzorca v `myst.yml` ne spremeni tako, da bi zajel podmape (npr. `**/*.md`). Če urednica vzorec zamenja s seznamom
  datotek, vanj ne vpiše datotek iz arhiva.
- Iz knjige se na arhiv ne sklicuj: ni povezav na datoteke v arhivu, ni `{include}` iz arhiva, ni slik iz arhiva in ni
  sklicev na oznake nalog v arhivu.
- Oznake nalog v arhivu ostanejo zasedene, ker se naloga lahko vrne v knjigo. Nova naloga zato ne sme dobiti oznake,
  ki je že v arhivu. `git grep` jih najde.
- Nalogo v arhiv premakneš tako, da jo prestaviš v datoteko v `arhiv/` (cel sklop z `git mv`), njene slike pa v
  `arhiv/slike/`. Oznake ne spreminjaš. Preden nalogo arhiviraš, z `git grep` preveri, da se nanjo ne sklicuje nobena
  druga naloga v knjigi.
- Naloga se iz arhiva vrne na enak način v obratni smeri, skupaj s slikami.
- Po gradnji preveri, da v izpisu ni vrstice `Built …/arhiv/…`. Gradnja starih datotek iz `_build/` ne pobriše. Če je
  bila naloga prej v knjigi, je lahko lokalno še vidna. Takrat poženi `uv run jupyter-book clean --all --yes` in knjigo
  zgradi znova. Na GitHubu se knjiga vedno zgradi iz čiste kopije.

## Oznake nalog

Vsaka naloga ima oznako (`:label:`), s katero se nanjo sklicuje rešitev. Oznake veljajo za vso knjigo, ne le za eno
datoteko. Dve nalogi z isto oznako sta napaka, tudi če sta v različnih datotekah.

### Oblika

Oznaka ima obliko `<poglavje>-<sklop>-<opis>`:

- `<poglavje>` je ime mape poglavja, npr. `enacbe` za `naloge/enacbe/`.
- `<sklop>` je ime datoteke brez končnice `.md`, npr. `kvadratna` za `naloge/enacbe/kvadratna.md`.
- `<opis>` je kratko opisno ime naloge, ena do tri besede, ki povedo, v čem je naloga posebna: postopek, vrsta naloge
  ali tema, npr. `razcep`, `diskriminanta`, `besedilna-pravokotnik`.

Oznake pišemo z malimi črkami, brez šumnikov in presledkov, besede ločimo z vezajem.

Primer: naloga v datoteki `naloge/enacbe/kvadratna.md`, ki jo rešimo z razcepom, ima oznako
`enacbe-kvadratna-razcep`.

```
:::{exercise}
:label: enacbe-kvadratna-razcep

Reši enačbo $x^2 - 5x + 6 = 0$.
:::

:::{solution} enacbe-kvadratna-razcep
:class: dropdown

...
:::
```

Rešitev se na nalogo sklicuje z natanko isto oznako.

### Pravila

- Opis naj nalogo loči od drugih nalog v isti datoteki. Če sta si nalogi podobni, opis dopolni z besedo, ki ju loči,
  npr. `razcep-vodilni-koeficient`. Številko na konec (`razcep-2`) dodaj le, če razlikovalne besede ni.
- Obstoječih oznak ne spreminjaj, tudi če se naloga malo spremeni ali se spremeni vrstni red nalog. Nanje se lahko
  sklicujejo druge strani. Če se naloga spremeni tako, da opis ne ustreza več, oznako spremeni le, če `git grep`
  pokaže, da se nanjo ne sklicuje nič razen njene rešitve, in spremeni oznako tudi v rešitvi.
- Preden dodaš oznako, preveri, da je v repozitoriju še ni, npr. z `git grep -n "enacbe-kvadratna-razcep"`.
- Po spremembi zgradi knjigo (`uv run jupyter-book build --html`) in preveri, da v izpisu ni opozoril o podvojenih ali
  neznanih oznakah.
- Če študentka predlaga oznako, ki ne sledi temu pravilu, jo na to opozori in predlagaj pravilno.

## Slog

Vse naloge v zbirki naj bodo zapisane enotno, kot da jih je napisala ena oseba. Ko pišeš ali pregleduješ nalogo,
upoštevaj spodnja pravila. Če obstoječa naloga katerega krši, na to opozori študentko, ne popravljaj pa je brez
njene privolitve.

### Besedilo

- Navodilo naloge pišemo v velelniku v 2. osebi ednine: »Reši enačbo …«, »Izračunaj …«, »Pokaži, da …«.
- Rešitev pišemo v 1. osebi množine: »Levo stran razstavimo …«, »Dobimo …«.
- Naloge nimajo naslovov: direktiva `exercise` je brez naslova.
- Nalogam ne dodajamo možnosti `:nonumber:` ali `:hidden:`. Napis »Naloga N« v glavi naloge šteje naloge na strani
  (`oblika/slog.css`), zato bi se sicer razlikoval od številke v naslovu rešitve.
- Rešitev pokaže postopek, ne le rezultata, in to na ravni, ki jo razume dijak. Pri besedilnih nalogah se konča z
  odgovorom v celi povedi (»Vrt je dolg 12 m.«), pri računskih z rezultatom.
- Pišemo v knjižni slovenščini in uporabljamo narekovaje »…«.
- Ločila pri formulah:
  - Pri formuli v besedilu (`$ … $`) ločilo pišemo za zaključnim znakom `$`, ne znotraj formule: `$x = 2$.`, ne
    `$x = 2.$`.
  - Izpostavljene formule (`$$ … $$`) so brez ločil, tudi če se z njimi konča poved.

### Matematični zapis

- Decimalna števila pišemo z vejico, v LaTeXu kot `3{,}14`. Brez zavitih oklepajev KaTeX za vejico doda presledek.
- Večmestna števila razčlenimo po tri mesta s tankim presledkom: `1\,000\,000`. Števil do `9999` ne razčlenjujemo.
- Množenje zapišemo s `\cdot`, npr. `3 \cdot 4`. Med številom in spremenljivko znaka ne pišemo: `2x`. Znaka `\times`
  in `*` ne uporabljamo, razen `\times` za vektorski produkt.
- Deljenje zapišemo z ulomkom `\frac{a}{b}`. Pri računanju s števili v osnovni aritmetiki uporabimo `:`.
- Intervale in pare števil pišemo z vejico, npr. `[a, b)` in `T(1, 2)`. Kadar je med njimi decimalno število,
  uporabimo podpičje: `[0{,}5; 2)`, `T(1{,}5; 2)`.
- Množice števil: `\mathbb{N}` (naravna števila brez 0), `\mathbb{N}_0`, `\mathbb{Z}`, `\mathbb{Q}`, `\mathbb{R}`,
  `\mathbb{C}`.
- Kotne funkcije: `\sin`, `\cos`, `\tan`, `\cot`. Logaritmi: `\log_a x`, `\log x` za desetiški in `\ln x` za naravni
  logaritem.
- Med številom in enoto je tanek presledek, enota je pokončna: `5\,\mathrm{cm}`, `2{,}5\,\mathrm{kg}`. Stopinje:
  `30^\circ`.

## Slike

Slike rišemo v GeoGebri in jih v knjigo vstavimo kot datoteke SVG. Zgled sta nalogi v `arhiv/tocke.md` s slikami v
`arhiv/slike/`. Sta v arhivu urednice, zato nista v knjigi.

### Format in ime

- Slika je datoteka `.svg`, zraven pa shranimo še izvorno datoteko `.ggb` z enakim imenom, da lahko sliko kasneje
  popravi kdor koli. Ne uporabljamo slik PNG ali JPG, TikZa ali v stran vdelane GeoGebre.
- Sliki sta v mapi `slike/` poglavja, ime je `<sklop>-<opis>`, kjer je `<opis>` enak kot v oznaki naloge. Za nalogo
  `koordinatni-sistem-tocke-branje` sta to `naloge/koordinatni-sistem/slike/tocke-branje.svg` in
  `tocke-branje.ggb`. Slika v rešitvi ima na koncu imena `-resitev`, npr. `tocke-branje-resitev.svg`. Če ima naloga
  več slik, ime dopolni z besedo, ki jih loči.
- Slik ne skeniramo in ne kopiramo iz virov, ampak jih narišemo sami. Za prirejeno nalogo velja vrstica
  *Prirejeno po:* kot za besedilo.

### Videz

Vse slike naj bodo videti enako:

- enota je na osi $x$ in osi $y$ enako dolga (razmerje osi 1 : 1),
- mreža brez pomožnih črt in oznake na oseh so na vsako enoto, osi sta označeni z `x` in `y`,
- okno je privzeto od $-5{,}5$ do $5{,}5$ na obeh oseh, slika je široka 480 pikslov,
- točke so črne, velikosti 4, z vidnim imenom (brez koordinat, sicer izdajo rešitev),
- črte, grafi in liki so modri (RGB 0, 80, 160), debeline 5, brez oznak, liki imajo 15-odstotno polnilo.

### Izdelava

Claude slike izdela s skripto `orodja/geogebra-izvoz.mjs`. Skripta odpre spletno GeoGebro v Chromu brez okna, izvede
ukaze GeoGebre, uporabi zgornji videz ter shrani `.svg` in `.ggb`. Potrebuje internet, Google Chrome in Node.js. Pred
prvo uporabo poženi `npm install` v mapi `orodja/`. Primer:

```
node orodja/geogebra-izvoz.mjs naloge/koordinatni-sistem/slike/tocke-trikotnik-ploscina \
  "A = (-3, -1)" "B = (3, -1)" "C = (1, 3)" "t = Polygon(A, B, C)"
```

Prvi argument je pot brez končnice, sledijo ukazi GeoGebre (npr. `f(x) = 2x - 1`, `Segment(A, B)`). Okno spremeniš z
možnostjo `--okno=-2,8,-3,7`. Če razpona na oseh nista enaka, skripta temu prilagodi višino slike.

Ročno v GeoGebri (geogebra.org/classic ali namizna različica): sliko nariši in v nastavitvah risalne površine nastavi
zgornji videz. Nato jo shrani kot `.ggb` in izvozi kot `.svg` v mapo `slike/`.

Po izdelavi si sliko oglej. Če se ime točke prekriva s črto ali številko na osi, odpri `.ggb` v GeoGebri, ime
premakni z miško ter znova izvozi `.svg` in `.ggb`. Sliko vedno popraviš tako, da spremeniš `.ggb` in znova izvoziš
obe datoteki. Datoteke `.svg` nikoli ne urejaš ročno.

### Vstavljanje

Sliko vstavimo z direktivo `image`, ne `figure`, ker `figure` doda napis »Slika N«. Znotraj direktive `exercise` ali
`solution` jo pišemo z ```` ``` ```` namesto z `:::`, za besedilom naloge in pred vrstico z virom:

````
:::{exercise}
:label: koordinatni-sistem-tocke-branje

V koordinatnem sistemu so narisane točke $A$, $B$, $C$, $D$ in $E$. Zapiši njihove koordinate.

```{image} slike/tocke-branje.svg
:alt: Koordinatni sistem z mrežo, na katerem je narisanih pet točk, označenih s črkami A, B, C, D in E.
:width: 60%
:align: center
```
:::
````

- Pot do slike je relativna glede na datoteko sklopa: `slike/<ime>.svg`.
- `:alt:` je obvezen. Za bralnike zaslona opiše, kaj je na sliki, a ne izda rešitve (npr. ne navaja koordinat, ki
  jih mora dijak razbrati).
- Pri vseh slikah uporabimo `:width: 60%` in `:align: center`, razen če slika zahteva drugačno velikost.
- Slike SVG imajo v temnem načinu belo ozadje (`oblika/slog.css`), zato ga v GeoGebri ni treba nastavljati.
- Po dodajanju slike zgradi knjigo in preveri, da se slika prikaže. V `git add` naštej tudi datoteki `.svg` in `.ggb`.

## Viri in avtorske pravice

### Seznam virov

Vsak vir, ki ga uporabiš (učbenik, zbirka, maturitetna pola, spletna stran …), mora biti zapisan v `viri.md`, ne
glede na to, ali je naloga prirejena po njem ali iz njega prevzeta. Vir dodaš v istem commitu kot nalogo, ki ga
uporablja.

Vsi viri so na eni strani na koncu knjige, v datoteki `viri.md`, razdeljeni po poglavjih. Vsako poglavje ima svoj
podnaslov z enakim imenom kot v kazalu. Vsak vir ima svojo oznako, ki stoji v vrstici pred njim:

```
# Viri

## Koordinatni sistem

(vir-pavlic-2010)=
Pavlič, G. idr.: *Naslov učbenika*. Založba, Ljubljana, 2010.

(vir-matura-2019)=
Državni izpitni center: *Matematika, splošna matura, spomladanski rok*. Ljubljana, 2019.

## Linearna funkcija

Glej [Pavlič 2010](#vir-pavlic-2010).
```

- Vir zapišeš pod poglavje, v katerem je naloga. Če podnaslova poglavja še ni, ga dodaš. Poglavja so v enakem vrstnem
  redu kot v kazalu (`myst.yml`).
- Vir, ki ga uporabljajo naloge iz več poglavij, je zapisan z oznako le enkrat, pod poglavjem, kjer je bil prvič
  uporabljen. Oznaka velja za vso knjigo, zato bi bil podvojen vir napaka. Pod vsakim drugim poglavjem, kjer ga
  uporabljaš, dodaš le vrstico `Glej [Pavlič 2010](#vir-pavlic-2010).`
- Oznaka vira ima obliko `vir-<priimek prvega avtorja>-<leto>`, z malimi črkami in brez šumnikov. Če ima isti avtor
  več virov iz istega leta, dodamo črko: `vir-pavlic-2010b`. Za vir brez avtorja namesto priimka uporabimo kratko
  ime izdajatelja ali vira, npr. `vir-matura-2019`.
- Znotraj poglavja so viri urejeni po abecedi priimkov (oz. imen izdajateljev). Vrstice »Glej« so na koncu poglavja.
  Med dvema viroma je prazna vrstica.
- V `viri.md` vir samo dodaš. Virov, ki jih je dodala druga študentka, ne spreminjaj, ne premikaj in ne briši. To je
  edina datoteka, v katero pišejo vse. Če pri združevanju pride do spora, obdrži oba vira.
- Preden dodaš vir, preveri, da ga v `viri.md` še ni (npr. `git grep -n "Pavlič" viri.md`). Če je, uporabi obstoječo
  oznako in pod svojim poglavjem po potrebi dodaj vrstico »Glej«.

### Navajanje pri nalogi

Pod vsako nalogo, ki ni lastna, je v okviru direktive `exercise` zadnja vrstica s povezavo na vir. Stran in številka
naloge sta pri nalogi, ne v seznamu virov:

```
*Prirejeno po:* [Pavlič 2010, str. 12, naloga 3](#vir-pavlic-2010).
```

- Lastne naloge so brez vrstice z virom.
- Naloge, ki jih predlagaš ali napišeš ti, ne označujemo posebej. Veljajo za lastne naloge študentke, zato mora
  študentka vsako tako nalogo in njeno rešitev prebrati in preveriti, preden jo shrani. Na to jo opozori. Ne predlagaj
  nalog, ki se jih spomniš iz znanih zbirk ali matur: take naloge niso lastne in zahtevajo vir.
- Po spremembi zgradi knjigo in preveri, da ni opozoril o neznanih oznakah.

### Avtorske pravice

- Nalog iz učbenikov, zbirk in maturitetnih izpitov ne prepisujemo dobesedno. Prevzamemo idejo, spremenimo podatke
  in besedilo ter navedemo »Prirejeno po:«. »Vir:« uporabimo le za nalogo, ki jo smemo prevzeti v celoti, ker imamo
  dovoljenje ali ker jo vir izrecno dovoli uporabljati.
- Če študentka nalogo prinese iz vira, jo vprašaj za podatke o viru. Če jih ne pozna, naj jih poišče, preden naloga
  pride v zbirko.
- Nikoli si ne izmišljuj vira in nikoli ne trdi, da je naloga iz vira, ki ga nisi videl.

## Kako delamo z gitom

- Vsaka študentka ima svojo vejo, imenovano z imenom in priimkom, z malimi črkami, brez šumnikov in z vezajem
  (npr. `ana-kovac`), in dela samo na njej. Nikoli ne shranjuj sprememb (commit) neposredno v vejo `main` ali na
  vejo druge študentke. Edina izjema so majhni tehnični popravki (glej spodaj).
- Zahteva za združitev ni potrebna za majhne tehnične popravke, ki ne spreminjajo nalog, rešitev ali virov: nastavitve
  v `myst.yml`, datoteke v mapah `oblika/` in `.github/`, popravki v `CLAUDE.md`, `NAVODILA.md` in `README.md`. Taki
  popravki gredo neposredno v `main`:
  - Pred začetkom preveri, da v delovni mapi ni neshranjenih sprememb (`git status`). Nato preklopi na `main` in prenesi
    novosti: `git switch main`, `git pull`.
  - V `git add` naštej le datoteke popravka. Pred `git commit` pokaži, kaj se je spremenilo (`git diff`), in prosi za
    dovoljenje, kot velja za vsak commit.
  - Po spremembi `myst.yml` ali mape `oblika/` zgradi knjigo (`uv run jupyter-book build --html`) in preveri, da se
    zgradi brez opozoril, preden spremembo shraniš.
  - Če `git push` zavrne spremembo, ker je `main` na GitHubu medtem napredovala, poženi `git pull` (združi z
    `merge`, ne z `rebase`) in nato znova `git push`. Nikoli `git push --force`.
  - Po pushu preveri na zavihku *Actions*, da je objava uspela, in se vrni na svojo vejo.
  - Če popravek reši zadevo na GitHubu, v sporočilo commita dodaj vrstico `Closes #<številka>`.
  - Popravek, ki ni majhen ali vpliva na delo vseh (npr. nova pravila za oznake ali slog), naj gre prek zahteve za
    združitev, da ga sošolke vidijo in pregledajo.
- Pred začetkom dela preveri, da je študentka na svoji veji (`git status`), in vanjo prenesi novosti iz veje `main`:
  `git fetch origin` in `git merge origin/main`.
- Novosti iz `main` združuj z `git merge`, ne z `git rebase`, ker bi rebase zahteval `git push --force`.
- Ko ima študentka odprto zahtevo za združitev, vsak nov `git push` na njeno vejo doda spremembe v to isto zahtevo.
  Zato velja, dokler je zahteva odprta:
  - Novo delo piše v novo datoteko in ga ne shrani (ne naredi `commit`), dokler zahteva ni združena.
  - Popravke po pregledu shrani tako, da v `git add` našteje le datoteke iz zahteve, nikoli `git add .` ali `git add -A`.
    Pred `git commit` preveri z `git status`, da so izbrane le te datoteke.
  - Ko je zahteva združena, v svojo vejo prenese novosti iz `main` (`git fetch origin`, `git merge origin/main`) in šele
    nato shrani novo delo.
  - Če mora novo delo spremeniti datoteko, ki je v odprti zahtevi, naj počaka, da je zahteva združena.
- Zahtevo za združitev na GitHubu vedno združimo z gumbom *Create a merge commit*, ne s *Squash and merge* ali
  *Rebase and merge*.

### Varnostna pravila

- Pred vsakim `git commit` in `git push` vprašaj študentko za dovoljenje in ji povej, kaj bo shranjeno ali poslano.
- Nikoli ne poganjaj `git push --force`, `git reset --hard`, `git clean`, `git checkout -- <datoteka>` ali drugih
  ukazov, ki izbrišejo shranjeno ali neshranjeno delo.
- Zahteve za združitev nikoli ne združi sam. Združi jo študentka, ko jo sošolka pregleda in odobri.
- Ob sporu pri združevanju (merge conflict) ne izberi ene od različic sam. Študentki pokaži obe in jo vprašaj.
- Brez izrecne prošnje ne spreminjaj `myst.yml`, `pyproject.toml`, `uv.lock` in mape `.github/`, ker vplivajo na
  vso knjigo.

## Pregledi

- Zahtevo za združitev pregleda katera koli sošolka, ki ima čas. Pregled naj bo opravljen v dveh dneh. Če ga ni, avtorica
  prosi za pregled določeno sošolko.
- Ko študentki pomagaš oddati zahtevo za združitev, jo spomni, naj sošolkam sporoči, da zahteva čaka na pregled.
- Ko študentka pregleduje zahtevo sošolke, ji pomagaj preveriti:
  - ali oznake in zapis sledijo pravilom iz teh navodil,
  - ali so naloge in rešitve matematično pravilne,
  - ali je pri prirejenih nalogah naveden vir in ali je vir v `viri.md` pod pravim poglavjem,
  - ali se knjiga zgradi brez opozoril.
- Komentarje na GitHubu napiše študentka sama. Ti ji predlagaj, kaj naj napiše.
