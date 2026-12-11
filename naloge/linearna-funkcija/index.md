# Linearna funkcija

## Predpis in graf

:::{exercise}
:label: linearna-funkcija-index-nicla

Nariši graf funkcije $f(x) = -\frac{3}{2}x + 3$. Določi njeno ničlo in začetno vrednost.
:::

:::{solution} linearna-funkcija-index-nicla
:class: dropdown

Graf linearne funkcije je premica, zato zadostujeta dve točki. Začetna vrednost je $f(0) = 3$, torej graf poteka skozi
točko $(0, 3)$. Ničlo dobimo iz enačbe $f(x) = 0$:

$$
-\frac{3}{2}x + 3 = 0
$$

Dobimo $x = 2$, graf torej poteka skozi točko $(2, 0)$. Skozi obe točki narišemo premico. Smerni koeficient je
$-\frac{3}{2}$, zato funkcija pada: ko se $x$ poveča za $2$, se vrednost zmanjša za $3$.

Ničla funkcije je $x = 2$, začetna vrednost pa $3$.
:::

:::{exercise}
:label: linearna-funkcija-index-tocka-na-grafu

Ali točka $T(4, -3)$ leži na grafu funkcije $f(x) = -\frac{3}{2}x + 3$? Utemelji.
:::

:::{solution} linearna-funkcija-index-tocka-na-grafu
:class: dropdown

Točka leži na grafu, če njeni koordinati zadoščata predpisu funkcije. Izračunamo vrednost funkcije pri $x = 4$:

$$
f(4) = -\frac{3}{2} \cdot 4 + 3 = -6 + 3 = -3
$$

Dobljena vrednost je enaka drugi koordinati točke $T$, zato točka $T$ leži na grafu funkcije $f$.
:::

:::{exercise}
:label: linearna-funkcija-index-graf-tabela

Izračunaj vrednosti funkcije $f(x) = 2x - 4$ pri $x = -2, -1, 0, 1, 2, 3$ in nariši njen graf.
:::

:::{solution} linearna-funkcija-index-graf-tabela
:class: dropdown

Vrednosti izračunamo in zapišemo v preglednico:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-8$ | $-6$ | $-4$ | $-2$ | $0$ | $2$ |

Točke $(x, f(x))$ vrišemo v koordinatni sistem in jih povežemo s premico. Graf seka os $y$ v točki $(0, -4)$ in os $x$
v točki $(2, 0)$. Smerni koeficient je $2$, zato funkcija narašča: ko se $x$ poveča za $1$, se vrednost funkcije
poveča za $2$.

```{image} slike/index-graf-tabela-resitev.svg
:alt: Koordinatni sistem z mrežo, v katerem je narisan graf linearne funkcije f in na njem dve točki, označeni z A in B.
:width: 60%
:align: center
```
:::

:::{exercise}
:label: linearna-funkcija-index-narasca-pada

Za vsako od funkcij ugotovi, ali narašča, pada ali je konstantna:
$f(x) = -2x + 1$, $g(x) = 3$, $h(x) = \frac{1}{2}x - 4$ in $i(x) = 5 - x$.
:::

:::{solution} linearna-funkcija-index-narasca-pada
:class: dropdown

Obnašanje linearne funkcije $y = kx + n$ določa predznak smernega koeficienta $k$: pri $k > 0$ funkcija narašča, pri
$k < 0$ pada, pri $k = 0$ pa je konstantna.

- Pri funkciji $f$ je $k = -2 < 0$, zato pada.
- Pri funkciji $g$ je $k = 0$, zato je konstantna.
- Pri funkciji $h$ je $k = \frac{1}{2} > 0$, zato narašča.
- Funkcijo $i$ zapišemo kot $i(x) = -x + 5$. Smerni koeficient je $k = -1 < 0$, zato pada.

Funkciji $f$ in $i$ padata, funkcija $g$ je konstantna, funkcija $h$ pa narašča.
:::

:::{exercise}
:label: linearna-funkcija-index-graf-narascajoca

Na sliki je graf linearne funkcije $f$. Z grafa preberi ničlo in začetno vrednost ter zapiši predpis funkcije $f$.

```{image} slike/index-graf-narascajoca.svg
:alt: Koordinatni sistem z mrežo, v katerem je narisan graf linearne funkcije f in na njem dve točki, označeni z A in B.
:width: 60%
:align: center
```
:::

:::{solution} linearna-funkcija-index-graf-narascajoca
:class: dropdown

Graf seka os $y$ v točki $(0, 3)$, zato je začetna vrednost $3$. Os $x$ seka v točki $(-2, 0)$, zato je ničla $-2$.

Smerni koeficient izračunamo iz obeh točk:

$$
k = \frac{3 - 0}{0 - (-2)} = \frac{3}{2}
$$

Za preizkus: $f(-2) = \frac{3}{2} \cdot (-2) + 3 = 0$.

Predpis funkcije je $f(x) = \frac{3}{2}x + 3$.
:::

:::{exercise}
:label: linearna-funkcija-index-graf-padajoca

Na sliki je graf linearne funkcije $g$. Zapiši predpis funkcije $g$ in izračunaj $g(5)$.

```{image} slike/index-graf-padajoca.svg
:alt: Koordinatni sistem z mrežo, v katerem je narisan graf linearne funkcije g in na njem dve točki, označeni z A in B.
:width: 60%
:align: center
```
:::

:::{solution} linearna-funkcija-index-graf-padajoca
:class: dropdown

Z grafa preberemo, da graf poteka skozi točki $(0, 4)$ in $(2, 0)$. Začetna vrednost je torej $4$. Smerni koeficient je

$$
k = \frac{0 - 4}{2 - 0} = -2
$$

Predpis funkcije je $g(x) = -2x + 4$. Izračunamo še $g(5) = -2 \cdot 5 + 4 = -6$.

Velja $g(x) = -2x + 4$ in $g(5) = -6$.
:::

:::{exercise}
:label: linearna-funkcija-index-dve-funkciji

V isti koordinatni sistem nariši grafa funkcij $f(x) = \frac{1}{2}x + 1$ in $g(x) = -x + 4$. Z grafa preberi presečišče
grafov in ga preveri računsko.
:::

:::{solution} linearna-funkcija-index-dve-funkciji
:class: dropdown

Za vsak graf zadostujeta dve točki. Graf funkcije $f$ poteka skozi točki $(0, 1)$ in $(4, 3)$, graf funkcije $g$ pa
skozi točki $(0, 4)$ in $(4, 0)$. Z grafa preberemo, da se premici sekata v točki $(2, 2)$.

Računsko presečišče dobimo iz enačbe $f(x) = g(x)$:

$$
\frac{1}{2}x + 1 = -x + 4
$$

Dobimo $\frac{3}{2}x = 3$, torej $x = 2$. Vrednost $y$ izračunamo iz $f(2) = \frac{1}{2} \cdot 2 + 1 = 2$.

```{image} slike/index-dve-funkciji-resitev.svg
:alt: Koordinatni sistem z mrežo, v katerem sta narisana grafa dveh linearnih funkcij, ki se sekata v točki, označeni s P.
:width: 60%
:align: center
```

Grafa se sekata v točki $(2, 2)$.
:::

:::{exercise}
:label: linearna-funkcija-index-definicija-prepoznava

Katere od naslednjih funkcij so linearne? Pri linearnih funkcijah zapiši smerni koeficient in začetno vrednost.

$$
f(x) = 3 - 2x, \qquad g(x) = x^2 + 1, \qquad h(x) = \frac{x}{4}, \qquad i(x) = \frac{2}{x} + 1, \qquad j(x) = 2(x - 1) + 3
$$
:::

:::{solution} linearna-funkcija-index-definicija-prepoznava
:class: dropdown

Linearna funkcija je funkcija oblike $f(x) = kx + n$, kjer sta $k$ in $n$ realni števili. Vsako funkcijo poskusimo
zapisati v tej obliki.

- Funkcija $f(x) = -2x + 3$ je linearna, $k = -2$ in $n = 3$.
- Funkcija $g$ vsebuje $x^2$, zato ni linearna.
- Funkcija $h(x) = \frac{1}{4}x$ je linearna, $k = \frac{1}{4}$ in $n = 0$.
- Pri funkciji $i$ je spremenljivka v imenovalcu, zato je ne moremo zapisati v obliki $kx + n$ in ni linearna.
- Funkcijo $j$ poenostavimo: $j(x) = 2x - 2 + 3 = 2x + 1$. Je linearna, $k = 2$ in $n = 1$.

Linearne so funkcije $f$, $h$ in $j$.
:::

## Enačba premice

:::{exercise}
:label: linearna-funkcija-index-premica-dve-tocki

Zapiši enačbo premice skozi točki $A(-1, 5)$ in $B(3, -3)$.
:::

:::{solution} linearna-funkcija-index-premica-dve-tocki
:class: dropdown

Najprej izračunamo smerni koeficient:

$$
k = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2
$$

Enačba premice je $y = -2x + n$. Koordinati točke $A$ vstavimo v enačbo:

$$
5 = -2 \cdot (-1) + n
$$

Dobimo $n = 3$. Za preizkus vstavimo še točko $B$: $-2 \cdot 3 + 3 = -3$, kar se ujema.

Enačba premice je $y = -2x + 3$.
:::

:::{exercise}
:label: linearna-funkcija-index-oblike-enacbe

Enačbo premice $4x - 2y + 6 = 0$ zapiši v eksplicitni in v odsekovni obliki.
:::

:::{solution} linearna-funkcija-index-oblike-enacbe
:class: dropdown

Eksplicitno obliko dobimo, če enačbo rešimo na $y$:

$$
-2y = -4x - 6
$$

Dobimo $y = 2x + 3$.

Za odsekovno obliko $\frac{x}{m} + \frac{y}{n} = 1$ potrebujemo presečišči z osema. Pri $y = 0$ dobimo
$2x + 3 = 0$, torej $x = -\frac{3}{2}$. Pri $x = 0$ dobimo $y = 3$. Odsekovna oblika je

$$
\frac{x}{-\frac{3}{2}} + \frac{y}{3} = 1
$$
:::

:::{exercise}
:label: linearna-funkcija-index-premica-smer-tocka

Zapiši enačbo premice s smernim koeficientom $-3$, ki poteka skozi točko $T(2, -1)$.
:::

:::{solution} linearna-funkcija-index-premica-smer-tocka
:class: dropdown

Enačba premice je $y = -3x + n$. Koordinati točke $T$ vstavimo v enačbo:

$$
-1 = -3 \cdot 2 + n
$$

Dobimo $n = 5$.

Enačba premice je $y = -3x + 5$.
:::

:::{exercise}
:label: linearna-funkcija-index-premica-vzporedna

Zapiši enačbo premice, ki je vzporedna premici $y = \frac{2}{3}x - 1$ in poteka skozi točko $A(6, 5)$.
:::

:::{solution} linearna-funkcija-index-premica-vzporedna
:class: dropdown

Vzporedni premici imata enaka smerna koeficienta, zato je iskana premica oblike $y = \frac{2}{3}x + n$. Koordinati točke
$A$ vstavimo v enačbo:

$$
5 = \frac{2}{3} \cdot 6 + n
$$

Dobimo $5 = 4 + n$, torej $n = 1$.

Enačba premice je $y = \frac{2}{3}x + 1$.
:::

:::{exercise}
:label: linearna-funkcija-index-premica-pravokotna

Zapiši enačbo premice, ki poteka skozi točko $B(4, 1)$ in je pravokotna na premico $2x + y - 3 = 0$.
:::

:::{solution} linearna-funkcija-index-premica-pravokotna
:class: dropdown

Dano premico rešimo na $y$ in dobimo $y = -2x + 3$, torej je njen smerni koeficient $k_1 = -2$. Produkt smernih
koeficientov pravokotnih premic je $-1$:

$$
-2 \cdot k_2 = -1
$$

Dobimo $k_2 = \frac{1}{2}$. Iskana premica je oblike $y = \frac{1}{2}x + n$. Koordinati točke $B$ vstavimo v enačbo:
$1 = \frac{1}{2} \cdot 4 + n$, torej $n = -1$.

Enačba premice je $y = \frac{1}{2}x - 1$.
:::

:::{exercise}
:label: linearna-funkcija-index-premica-odseka

Premica seka os $x$ v točki $A(4, 0)$ in os $y$ v točki $B(0, -3)$. Njeno enačbo zapiši v odsekovni, implicitni in
eksplicitni obliki.
:::

:::{solution} linearna-funkcija-index-premica-odseka
:class: dropdown

Odsekovna oblika je $\frac{x}{m} + \frac{y}{n} = 1$, kjer sta $m$ in $n$ odseka na oseh. Tu je $m = 4$ in $n = -3$:

$$
\frac{x}{4} + \frac{y}{-3} = 1
$$

Enačbo pomnožimo z $12$ in dobimo $3x - 4y = 12$, torej implicitna oblika $3x - 4y - 12 = 0$.

Eksplicitno obliko dobimo, če enačbo rešimo na $y$: $-4y = -3x + 12$, torej $y = \frac{3}{4}x - 3$. Za preizkus: pri
$x = 4$ je $\frac{3}{4} \cdot 4 - 3 = 0$.

Odsekovna oblika je $\frac{x}{4} + \frac{y}{-3} = 1$, implicitna $3x - 4y - 12 = 0$, eksplicitna pa
$y = \frac{3}{4}x - 3$.
:::

## Lega premic

:::{exercise}
:label: linearna-funkcija-index-vzporednost-parameter

Za katero vrednost parametra $m$ sta premici $y = (m + 1)x - 2$ in $y = 3x + 5$ vzporedni? Za katero sta pravokotni?
:::

:::{solution} linearna-funkcija-index-vzporednost-parameter
:class: dropdown

Smerna koeficienta sta $k_1 = m + 1$ in $k_2 = 3$.

Premici sta vzporedni, če imata enaka smerna koeficienta: $m + 1 = 3$, torej $m = 2$.

Premici sta pravokotni, če je produkt smernih koeficientov enak $-1$:

$$
(m + 1) \cdot 3 = -1
$$

Dobimo $m + 1 = -\frac{1}{3}$, torej $m = -\frac{4}{3}$.

Premici sta vzporedni pri $m = 2$ in pravokotni pri $m = -\frac{4}{3}$.
:::

:::{exercise}
:label: linearna-funkcija-index-sovpadanje-parameter

Za katero vrednost parametra $a$ sta premici $ax + 2y = 6$ in $3x + y = 3$ vzporedni? Ali v tem primeru sovpadata?
:::

:::{solution} linearna-funkcija-index-sovpadanje-parameter
:class: dropdown

Obe enačbi rešimo na $y$. Iz prve dobimo $y = -\frac{a}{2}x + 3$, iz druge $y = -3x + 3$.

Premici sta vzporedni, če imata enaka smerna koeficienta:

$$
-\frac{a}{2} = -3
$$

Dobimo $a = 6$. Pri tej vrednosti imata obe premici tudi enak začetni člen $3$. Res je pri $a = 6$ prva enačba
$6x + 2y = 6$, kar je druga enačba, pomnožena z $2$.

Premici sta vzporedni pri $a = 6$ in v tem primeru sovpadata.
:::

:::{exercise}
:label: linearna-funkcija-index-paralelogram

Pokaži, da je štirikotnik $ABCD$ z oglišči $A(0, 0)$, $B(4, 1)$, $C(5, 5)$ in $D(1, 4)$ paralelogram.
:::

:::{solution} linearna-funkcija-index-paralelogram
:class: dropdown

Štirikotnik je paralelogram, če sta nasprotni stranici vzporedni, torej imata enaka smerna koeficienta. Izračunamo
smerne koeficiente stranic:

$$
k_{AB} = \frac{1 - 0}{4 - 0} = \frac{1}{4}, \qquad k_{DC} = \frac{5 - 4}{5 - 1} = \frac{1}{4}
$$

$$
k_{BC} = \frac{5 - 1}{5 - 4} = 4, \qquad k_{AD} = \frac{4 - 0}{1 - 0} = 4
$$

Velja $k_{AB} = k_{DC}$ in $k_{BC} = k_{AD}$, zato je $AB \parallel DC$ in $BC \parallel AD$. Štirikotnik $ABCD$ ima
torej dva para vzporednih stranic in je paralelogram.
:::

## Linearne enačbe in neenačbe

:::{exercise}
:label: linearna-funkcija-index-enacba-ulomki

Reši enačbo $\frac{2x - 1}{3} - \frac{x + 2}{2} = 1$.
:::

:::{solution} linearna-funkcija-index-enacba-ulomki
:class: dropdown

Enačbo pomnožimo z najmanjšim skupnim večkratnikom imenovalcev, to je $6$:

$$
2(2x - 1) - 3(x + 2) = 6
$$

Oklepaje odpravimo: $4x - 2 - 3x - 6 = 6$, torej $x - 8 = 6$. Dobimo $x = 14$.

Za preizkus vstavimo v prvotno enačbo: $\frac{27}{3} - \frac{16}{2} = 9 - 8 = 1$.

Rešitev enačbe je $x = 14$.
:::

:::{exercise}
:label: linearna-funkcija-index-enacba-identicna-brez-resitve

Reši enačbi v množici $\mathbb{R}$. Pri vsaki ugotovi, ali je identična ali nima rešitve.

- a) $2(x + 3) - 5 = 2x + 1$
- b) $3(x - 1) + 2 = 3x - 4$
:::

:::{solution} linearna-funkcija-index-enacba-identicna-brez-resitve
:class: dropdown

- a) Levo stran poenostavimo: $2x + 6 - 5 = 2x + 1$. Dobimo $2x + 1 = 2x + 1$, kar velja za vsak $x$. Enačba je
  identična, rešitev je vsako realno število.
- b) Levo stran poenostavimo: $3x - 3 + 2 = 3x - 1$. Dobimo $3x - 1 = 3x - 4$. Ko odštejemo $3x$, dobimo
  $-1 = -4$, kar ne velja za noben $x$. Enačba nima rešitve.

Enačba a) je identična, enačba b) nima rešitve.
:::

:::{exercise}
:label: linearna-funkcija-index-neenacba-osnovna

Reši neenačbo $5 - 2x \ge 11$ in rešitev zapiši z intervalom.
:::

:::{solution} linearna-funkcija-index-neenacba-osnovna
:class: dropdown

Od obeh strani odštejemo $5$:

$$
-2x \ge 6
$$

Obe strani delimo z $-2$. Pri deljenju z negativnim številom se znak neenakosti obrne, zato dobimo $x \le -3$.

Za preizkus vstavimo $x = -4$: $5 + 8 = 13 \ge 11$ velja, pri $x = 0$ pa je $5 \ge 11$ napačno.

Rešitev neenačbe je interval $(-\infty, -3]$.
:::

:::{exercise}
:label: linearna-funkcija-index-neenacba-dvorana

Najem dvorane stane $80$ € in še $12$ € za vsako uro. Največ koliko ur lahko najamemo dvorano, če imamo na voljo
$200$ €?
:::

:::{solution} linearna-funkcija-index-neenacba-dvorana
:class: dropdown

Število ur označimo s $t$. Skupni strošek je $80 + 12t$ evrov in ne sme presegati $200$ evrov:

$$
80 + 12t \le 200
$$

Odštejemo $80$: $12t \le 120$, torej $t \le 10$.

Dvorano lahko najamemo največ $10$ ur.
:::

## Sistem linearnih enačb

:::{exercise}
:label: linearna-funkcija-index-presecisce

Izračunaj presečišče premic $y = 2x - 1$ in $3x + 2y = 12$.
:::

:::{solution} linearna-funkcija-index-presecisce
:class: dropdown

Presečišče je rešitev sistema obeh enačb. Prvo enačbo vstavimo v drugo (zamenjalni način):

$$
3x + 2(2x - 1) = 12
$$

Dobimo $7x - 2 = 12$, torej $x = 2$. Iz prve enačbe izračunamo $y = 2 \cdot 2 - 1 = 3$. Za preizkus vstavimo v drugo
enačbo: $3 \cdot 2 + 2 \cdot 3 = 12$.

Presečišče je točka $(2, 3)$.
:::

:::{exercise}
:label: linearna-funkcija-index-sistem-brez-resitve

Reši sistem enačb $x + 2y = 3$ in $2x + 4y = 5$. Kaj rezultat pove o premicah, ki ju določata enačbi?
:::

:::{solution} linearna-funkcija-index-sistem-brez-resitve
:class: dropdown

Prvo enačbo pomnožimo z $-2$ in jo prištejemo drugi:

$$
\begin{aligned}
-2x - 4y &= -6 \\
2x + 4y &= 5
\end{aligned}
$$

Po seštevanju dobimo $0 = -1$, kar ne drži za noben $x$ in $y$. Sistem nima rešitve.

Enačbi zapišemo v eksplicitni obliki: $y = -\frac{1}{2}x + \frac{3}{2}$ in $y = -\frac{1}{2}x + \frac{5}{4}$. Premici imata
enak smerni koeficient in različna začetna člena, zato sta vzporedni in se ne sekata.

Sistem nima rešitve, ker sta premici vzporedni in različni.
:::

:::{exercise}
:label: linearna-funkcija-index-sistem-zvezki

V trgovini so za $3$ zvezke in $2$ svinčnika plačali $7{,}10$ €, za $2$ zvezka in $5$ svinčnikov pa $9{,}50$ €. Koliko
stane en zvezek in koliko en svinčnik?
:::

:::{solution} linearna-funkcija-index-sistem-zvezki
:class: dropdown

Cena zvezka naj bo $z$, cena svinčnika pa $s$ (v evrih). Iz besedila dobimo sistem:

$$
\begin{aligned}
3z + 2s &= 7{,}1 \\
2z + 5s &= 9{,}5
\end{aligned}
$$

Spremenljivko $s$ odpravimo: prvo enačbo pomnožimo s $5$, drugo z $2$:

$$
\begin{aligned}
15z + 10s &= 35{,}5 \\
4z + 10s &= 19
\end{aligned}
$$

Enačbi odštejemo: $11z = 16{,}5$, torej $z = 1{,}5$. Iz prve enačbe je $2s = 7{,}1 - 4{,}5 = 2{,}6$, torej $s = 1{,}3$.

Za preizkus: $2 \cdot 1{,}5 + 5 \cdot 1{,}3 = 3 + 6{,}5 = 9{,}5$.

Zvezek stane $1{,}50$ €, svinčnik pa $1{,}30$ €.
:::

## Modeliranje

:::{exercise}
:label: linearna-funkcija-index-sveca

Sveča je visoka $24\,\mathrm{cm}$ in vsako uro zgori $1{,}5\,\mathrm{cm}$. Zapiši predpis funkcije, ki opisuje višino
sveče po $t$ urah, in izračunaj, po koliko urah sveča dogori.
:::

:::{solution} linearna-funkcija-index-sveca
:class: dropdown

Začetna višina sveče je $24\,\mathrm{cm}$, vsako uro pa se zmanjša za $1{,}5\,\mathrm{cm}$. Višina po $t$ urah je

$$
v(t) = 24 - 1{,}5t
$$

Sveča dogori, ko je njena višina enaka $0$:

$$
24 - 1{,}5t = 0
$$

Dobimo $t = 16$.

Sveča dogori po $16$ urah.
:::

:::{exercise}
:label: linearna-funkcija-index-rastlina

Rastlina je bila po $2$ tednih visoka $14\,\mathrm{cm}$, po $5$ tednih pa $26\,\mathrm{cm}$. Predpostavi, da raste
enakomerno. Zapiši predpis funkcije, ki opisuje višino rastline po $t$ tednih, in izračunaj, kako visoka je po
$10$ tednih. Kolikšna je bila višina ob začetku opazovanja?
:::

:::{solution} linearna-funkcija-index-rastlina
:class: dropdown

Pri enakomerni rasti je višina linearna funkcija časa, $h(t) = kt + n$. Smerni koeficient je prirastek na teden:

$$
k = \frac{26 - 14}{5 - 2} = 4
$$

Koordinati prve meritve vstavimo v predpis: $14 = 4 \cdot 2 + n$, torej $n = 6$. Predpis je $h(t) = 4t + 6$.

Po $10$ tednih je $h(10) = 4 \cdot 10 + 6 = 46$. Ob začetku opazovanja ($t = 0$) je $h(0) = 6$.

Višina rastline je $h(t) = 4t + 6$ (v centimetrih). Po $10$ tednih je rastlina visoka $46\,\mathrm{cm}$, ob začetku
opazovanja pa je bila visoka $6\,\mathrm{cm}$.
:::

:::{exercise}
:label: linearna-funkcija-index-model-vrednotenje-voda

Temperaturo vode, ki jo segrevamo v loncu, v prvih minutah opisuje model $T(t) = 20 + 8t$, kjer je $T$ temperatura
v stopinjah Celzija in $t$ čas v minutah od vklopa.

- a) Kolikšna je temperatura vode po $5$ minutah?
- b) Po koliko minutah je voda segreta na $84^\circ\mathrm{C}$?
- c) Kaj po modelu pričakujemo po $15$ minutah? Ali je to smiselno?
:::

:::{solution} linearna-funkcija-index-model-vrednotenje-voda
:class: dropdown

- a) $T(5) = 20 + 8 \cdot 5 = 60$.
- b) Rešimo enačbo $20 + 8t = 84$. Dobimo $8t = 64$, torej $t = 8$.
- c) $T(15) = 20 + 8 \cdot 15 = 140$. Voda pri običajnem zračnem tlaku zavre pri $100^\circ\mathrm{C}$ in se ne
  segreje čez to temperaturo, zato napoved $140^\circ\mathrm{C}$ ni smiselna. Model velja le, dokler je
  $T \le 100$, to je pri $20 + 8t \le 100$, torej za $0 \le t \le 10$.

Po $5$ minutah je voda segreta na $60^\circ\mathrm{C}$, na $84^\circ\mathrm{C}$ pa po $8$ minutah. Napoved za $15$
minut ni smiselna, ker model velja le prvih $10$ minut.
:::

