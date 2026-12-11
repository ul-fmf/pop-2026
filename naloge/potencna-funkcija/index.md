# Potenčna funkcija

Potenčna funkcija je funkcija oblike $f(x) = x^n$, kjer je eksponent $n$ celo število, različno od $0$. V tem poglavju
so naloge o lastnostih in grafih potenčnih funkcij. Spodaj so zbrane formule in
lastnosti, ki pridejo prav pri reševanju.

## Pravila za računanje s potencami

Za realni števili $a, b \neq 0$ in celi števili $m, n$ velja:

$$
\begin{aligned}
a^m \cdot a^n &= a^{m + n} &\qquad \frac{a^m}{a^n} &= a^{m - n} \\
(a^m)^n &= a^{m \cdot n} &\qquad a^0 &= 1 \\
(a \cdot b)^n &= a^n \cdot b^n &\qquad \left(\frac{a}{b}\right)^n &= \frac{a^n}{b^n} \\
a^{-n} &= \frac{1}{a^n} &\qquad \left(\frac{a}{b}\right)^{-n} &= \left(\frac{b}{a}\right)^n
\end{aligned}
$$

## Lastnosti potenčnih funkcij $f(x) = x^n$

Grafi vseh potenčnih funkcij potekajo skozi točko $T(1, 1)$.

**Naravni sodi eksponent** ($n = 2, 4, 6, \ldots$):

- definicijsko območje je $\mathbb{R}$, zaloga vrednosti je $[0, \infty)$,
- funkcija je soda, njen graf je simetričen glede na os $y$ in poteka skozi točki $(-1, 1)$ in $(0, 0)$,
- na intervalu $(-\infty, 0]$ pada, na intervalu $[0, \infty)$ narašča.

```{image} slike/index-lastnosti-sodi.svg
:alt: Graf funkcije y = x^2, parabola s temenom v koordinatnem izhodišču.
:width: 40%
:align: center
```

**Naravni lihi eksponent** ($n = 1, 3, 5, \ldots$):

- definicijsko območje in zaloga vrednosti sta $\mathbb{R}$,
- funkcija je liha, njen graf je simetričen glede na koordinatno izhodišče in poteka skozi točki $(-1, -1)$ in $(0, 0)$,
- funkcija povsod narašča.

```{image} slike/index-lastnosti-lihi.svg
:alt: Graf funkcije y = x^3, ki poteka skozi koordinatno izhodišče in povsod narašča.
:width: 40%
:align: center
```

**Negativni sodi eksponent** ($n = -2, -4, \ldots$):

- definicijsko območje je $\mathbb{R} \setminus \{0\}$, zaloga vrednosti je $(0, \infty)$,
- funkcija je soda, njen graf poteka skozi točko $(-1, 1)$,
- na intervalu $(-\infty, 0)$ narašča, na intervalu $(0, \infty)$ pada,
- premica $x = 0$ je navpična asimptota (pol), premica $y = 0$ je vodoravna asimptota.

```{image} slike/index-lastnosti-negativni-sodi.svg
:alt: Graf funkcije y = x^(−2) z dvema vejama nad osjo x, ki se približujeta koordinatnima osema.
:width: 40%
:align: center
```

**Negativni lihi eksponent** ($n = -1, -3, \ldots$):

- definicijsko območje in zaloga vrednosti sta $\mathbb{R} \setminus \{0\}$,
- funkcija je liha, njen graf poteka skozi točko $(-1, -1)$,
- na intervalu $(-\infty, 0)$ in na intervalu $(0, \infty)$ pada,
- premica $x = 0$ je navpična asimptota (pol), premica $y = 0$ je vodoravna asimptota.

```{image} slike/index-lastnosti-negativni-lihi.svg
:alt: Graf funkcije y = x^(−1) z vejama v I. in III. kvadrantu, ki se približujeta koordinatnima osema.
:width: 40%
:align: center
```

## Premik grafa

Graf funkcije $g(x) = (x - p)^n + q$ dobimo tako, da graf funkcije $f(x) = x^n$ premaknemo za $p$ v smeri osi $x$ in
za $q$ v smeri osi $y$. Če ima $f$ asimptoti $x = 0$ in $y = 0$, ima $g$ asimptoti $x = p$ in $y = q$.

## Naloge

Naloge so urejene od lažjih k težjim. Kjer je treba risati, je pod nalogo prazen koordinatni sistem.

:::{exercise}
:label: potencna-funkcija-index-prepoznavanje

Ugotovi, katere od danih funkcij so potenčne funkcije oblike $f(x) = x^n$. Pri potenčnih funkcijah zapiši eksponent
$n$.

1. $f_1(x) = x^5$
2. $f_2(x) = 5x$
3. $f_3(x) = 5^x$
4. $f_4(x) = \frac{1}{x^2}$
5. $f_5(x) = x^2 + 1$
6. $f_6(x) = (x^2)^3$
7. $f_7(x) = x^3 \cdot x^{-4}$
:::

:::{solution} potencna-funkcija-index-prepoznavanje
:class: dropdown

Pri vsaki funkciji preverimo, ali lahko predpis zapišemo kot eno samo potenco spremenljivke $x$ s celim eksponentom.

1. Funkcija $f_1$ je potenčna, $n = 5$.
2. Funkcija $f_2$ ni potenčna funkcija oblike $x^n$. Spremenljivko $x$ pomnožimo s $5$, zato je to linearna funkcija
   (premo sorazmerje).
3. Funkcija $f_3$ ni potenčna, ker je spremenljivka v eksponentu. To je eksponentna funkcija.
4. Funkcija $f_4$ je potenčna, ker je $\frac{1}{x^2} = x^{-2}$. Eksponent je $n = -2$.
5. Funkcija $f_5$ ni potenčna. Potenci $x^2$ smo prišteli $1$, zato je njen graf premaknjen graf funkcije $x^2$.
6. Funkcija $f_6$ je potenčna, ker je $(x^2)^3 = x^{2 \cdot 3} = x^6$. Eksponent je $n = 6$.
7. Funkcija $f_7$ je potenčna, ker je $x^3 \cdot x^{-4} = x^{3 - 4} = x^{-1}$. Eksponent je $n = -1$.
:::

:::{exercise}
:label: potencna-funkcija-index-vrednosti

Dana je funkcija $f(x) = x^{-3}$. Izračunaj $f(2)$, $f(-1)$, $f\left(\frac{1}{2}\right)$ in $f(-3)$.
:::

:::{solution} potencna-funkcija-index-vrednosti
:class: dropdown

Funkcijo zapišemo kot ulomek: $f(x) = x^{-3} = \frac{1}{x^3}$. Nato vstavimo dana števila:

$$
\begin{aligned}
f(2) &= \frac{1}{2^3} = \frac{1}{8} &\qquad f(-1) &= \frac{1}{(-1)^3} = \frac{1}{-1} = -1 \\
f\left(\frac{1}{2}\right) &= \frac{1}{\left(\frac{1}{2}\right)^3} = \frac{1}{\frac{1}{8}} = 8 &\qquad
f(-3) &= \frac{1}{(-3)^3} = \frac{1}{-27} = -\frac{1}{27}
\end{aligned}
$$
:::

:::{exercise}
:label: potencna-funkcija-index-graf-sodi

V isti koordinatni sistem nariši grafa funkcij $f(x) = x^2$ in $g(x) = x^4$. Pomagaj si s tabelo vrednosti za
$x = -2, -1, -\frac{1}{2}, 0, \frac{1}{2}, 1, 2$. Z grafov odčitaj, za katera števila $x$ je $x^4 < x^2$.

```{image} slike/index-graf-sodi.svg
:alt: Prazen pravokotni koordinatni sistem z mrežo, na obeh oseh od −5 do 5.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-graf-sodi
:class: dropdown

Izračunamo vrednosti obeh funkcij:

| $x$    | $-2$ | $-1$ | $-\frac{1}{2}$ | $0$ | $\frac{1}{2}$  | $1$ | $2$  |
| ------ | ---- | ---- | -------------- | --- | -------------- | --- | ---- |
| $f(x)$ | $4$  | $1$  | $\frac{1}{4}$  | $0$ | $\frac{1}{4}$  | $1$ | $4$  |
| $g(x)$ | $16$ | $1$  | $\frac{1}{16}$ | $0$ | $\frac{1}{16}$ | $1$ | $16$ |

Točke vrišemo v koordinatni sistem in jih povežemo z gladko krivuljo.

```{image} slike/index-graf-sodi-resitev.svg
:alt: Grafa funkcij f(x) = x^2 in g(x) = x^4, ki se sekata v točkah (−1, 1), (0, 0) in (1, 1). Graf funkcije g je ob izhodišču bolj ploščat, za |x| > 1 pa strmejši.
:width: 60%
:align: center
```

Oba grafa sta simetrična glede na os $y$ in se sekata v točkah $(-1, 1)$, $(0, 0)$ in $(1, 1)$. Za $|x| > 1$ graf
funkcije $g$ narašča hitreje in leži nad grafom funkcije $f$. Med $-1$ in $1$ pa leži graf funkcije $g$ pod grafom
funkcije $f$, razen v točki $(0, 0)$, kjer se grafa dotikata.

Neenakost $x^4 < x^2$ velja za $x \in (-1, 0) \cup (0, 1)$.
:::

:::{exercise}
:label: potencna-funkcija-index-graf-negativni

V isti koordinatni sistem nariši grafa funkcij $f(x) = x^{-1}$ in $g(x) = x^{-2}$ in vriši njune asimptote. V čem se
grafa razlikujeta pri negativnih vrednostih $x$?

```{image} slike/index-graf-negativni.svg
:alt: Prazen pravokotni koordinatni sistem z mrežo, na obeh oseh od −5 do 5.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-graf-negativni
:class: dropdown

Funkciji zapišemo kot $f(x) = \frac{1}{x}$ in $g(x) = \frac{1}{x^2}$. Nobena ni definirana v točki $x = 0$. Izračunamo
nekaj vrednosti:

| $x$    | $-2$           | $-1$ | $-\frac{1}{2}$ | $\frac{1}{2}$ | $1$ | $2$           |
| ------ | -------------- | ---- | -------------- | ------------- | --- | ------------- |
| $f(x)$ | $-\frac{1}{2}$ | $-1$ | $-2$           | $2$           | $1$ | $\frac{1}{2}$ |
| $g(x)$ | $\frac{1}{4}$  | $1$  | $4$            | $4$           | $1$ | $\frac{1}{4}$ |

Ko se $x$ približuje $0$, vrednosti po absolutni vrednosti neomejeno naraščajo, zato je os $y$ (premica $x = 0$)
navpična asimptota. Ko je $|x|$ zelo velik, so vrednosti blizu $0$, zato je os $x$ (premica $y = 0$) vodoravna
asimptota. Obe funkciji imata torej asimptoti $x = 0$ in $y = 0$.

```{image} slike/index-graf-negativni-resitev.svg
:alt: Grafa funkcij f(x) = 1/x in g(x) = 1/x^2. Graf funkcije f ima veji v I. in III. kvadrantu, graf funkcije g v I. in II. kvadrantu.
:width: 60%
:align: center
```

Za pozitivne $x$ ležita oba grafa v I. kvadrantu in se sekata v točki $(1, 1)$. Za negativne $x$ so vrednosti funkcije
$f$ negativne, zato njen graf leži v III. kvadrantu. Vrednosti funkcije $g$ so zaradi sodega eksponenta pozitivne,
zato njen graf leži v II. kvadrantu.
:::

:::{exercise}
:label: potencna-funkcija-sodi-lihi

Za funkciji $f(x) = x^4$ in $g(x) = x^{-3}$ zapiši definicijsko območje, zalogo vrednosti in intervale, na katerih
funkcija narašča ali pada. Ugotovi tudi, ali je funkcija soda ali liha.
:::

:::{solution} potencna-funkcija-sodi-lihi
:class: dropdown

Funkcija $f(x) = x^4$ ima naravni sodi eksponent. Definirana je za vsa realna števila, njene vrednosti pa niso
negativne:

$$
D_f = \mathbb{R}, \qquad Z_f = [0, \infty)
$$

Ker je $f(-x) = (-x)^4 = x^4 = f(x)$, je funkcija soda. Na intervalu $(-\infty, 0]$ pada, na intervalu $[0, \infty)$
narašča.

Funkcijo $g$ zapišemo kot $g(x) = \frac{1}{x^3}$. Ni definirana v točki $x = 0$, in ker ulomek s števcem $1$ ni nikoli
enak $0$, tudi vrednosti $0$ ne doseže:

$$
D_g = \mathbb{R} \setminus \{0\}, \qquad Z_g = \mathbb{R} \setminus \{0\}
$$

Ker je $g(-x) = \frac{1}{(-x)^3} = -\frac{1}{x^3} = -g(x)$, je funkcija liha. Pada na intervalu $(-\infty, 0)$ in
na intervalu $(0, \infty)$.
:::

:::{exercise}
:label: potencna-funkcija-index-sodi-lihi-eksponent

Dane so funkcije $f(x) = x^6$, $g(x) = x^{-5}$, $h(x) = x^7$ in $k(x) = x^{-4}$. Brez risanja grafov ugotovi:

1. grafi katerih funkcij potekajo skozi točko $(-1, 1)$,
2. grafi katerih funkcij imajo točke v III. kvadrantu,
3. grafi katerih funkcij imajo navpično asimptoto $x = 0$.
:::

:::{solution} potencna-funkcija-index-sodi-lihi-eksponent
:class: dropdown

Odgovore razberemo iz eksponentov.

1. Velja $(-1)^n = 1$, če je $n$ sod, in $(-1)^n = -1$, če je $n$ lih. Skozi točko $(-1, 1)$ potekata grafa funkcij
   s sodim eksponentom, to sta $f$ in $k$.
2. Točke v III. kvadrantu imajo obe koordinati negativni. Potenca negativnega števila je negativna le pri lihem
   eksponentu, zato imata točke v III. kvadrantu grafa funkcij $g$ in $h$.
3. Funkcije z negativnim eksponentom niso definirane v točki $x = 0$, ko se $x$ približuje $0$, pa njihove vrednosti
   po absolutni vrednosti neomejeno naraščajo. Navpično asimptoto $x = 0$ imata grafa funkcij $g$ in $k$.
:::

:::{exercise}
:label: potencna-funkcija-tocka-na-grafu

Graf funkcije $f(x) = ax^3$ poteka skozi točko $T(2, -4)$. Določi število $a$ in izračunaj $f(-3)$.
:::

:::{solution} potencna-funkcija-tocka-na-grafu
:class: dropdown

Točka leži na grafu, zato je $f(2) = -4$:

$$
a \cdot 2^3 = -4 \quad \Rightarrow \quad 8a = -4 \quad \Rightarrow \quad a = -\frac{1}{2}
$$

Funkcija je $f(x) = -\frac{1}{2}x^3$, zato je

$$
f(-3) = -\frac{1}{2} \cdot (-3)^3 = -\frac{1}{2} \cdot (-27) = \frac{27}{2}
$$
:::

:::{exercise}
:label: potencna-funkcija-index-premik-lihi

S premikom grafa funkcije $f(x) = x^3$ nariši graf funkcije $g(x) = (x + 1)^3 + 1$. Izračunaj ničlo funkcije $g$ in
presečišče njenega grafa z osjo $y$.

```{image} slike/index-premik-lihi.svg
:alt: Prazen pravokotni koordinatni sistem z mrežo, na obeh oseh od −5 do 5.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-premik-lihi
:class: dropdown

Funkcija je oblike $g(x) = (x - p)^3 + q$ s $p = -1$ in $q = 1$. Graf funkcije $f(x) = x^3$ premaknemo za $1$ v levo
in za $1$ navzgor. Točka $(0, 0)$ se premakne v točko $(-1, 1)$, točki $(-1, -1)$ in $(1, 1)$ pa v točki $(-2, 0)$
in $(0, 2)$.

```{image} slike/index-premik-lihi-resitev.svg
:alt: Graf funkcije g(x) = (x + 1)^3 + 1, ki seka os x v točki (−2, 0) in os y v točki (0, 2).
:width: 60%
:align: center
```

Ničlo dobimo iz enačbe $g(x) = 0$:

$$
(x + 1)^3 + 1 = 0 \quad \Rightarrow \quad (x + 1)^3 = -1 \quad \Rightarrow \quad x + 1 = -1 \quad \Rightarrow \quad x = -2
$$

Ker ima funkcija $x^3$ lihi eksponent in povsod narašča, ima enačba $(x + 1)^3 = -1$ le eno rešitev.

Presečišče z osjo $y$ dobimo pri $x = 0$:

$$
g(0) = (0 + 1)^3 + 1 = 2
$$

Ničla funkcije $g$ je $x = -2$, graf seka os $y$ v točki $(0, 2)$.
:::

:::{exercise}
:label: potencna-funkcija-index-zrcaljenje

V isti koordinatni sistem nariši grafa funkcij $f(x) = x^{-2}$ in $g(x) = -x^{-2}$. Kako dobimo graf funkcije $g$ iz
grafa funkcije $f$? Zapiši zalogo vrednosti funkcije $g$ in intervala, na katerih $g$ narašča ali pada.

```{image} slike/index-zrcaljenje.svg
:alt: Prazen pravokotni koordinatni sistem z mrežo, na obeh oseh od −5 do 5.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-zrcaljenje
:class: dropdown

Velja $g(x) = -f(x)$, zato je vsaka vrednost funkcije $g$ nasprotna vrednosti funkcije $f$. Točka $(x, y)$ na grafu
funkcije $f$ preide v točko $(x, -y)$. Graf funkcije $g$ dobimo tako, da graf funkcije $f$ prezrcalimo čez os $x$.

```{image} slike/index-zrcaljenje-resitev.svg
:alt: Graf funkcije f(x) = x^(−2) nad osjo x in graf funkcije g(x) = −x^(−2) pod osjo x, ki je njegova zrcalna slika čez os x.
:width: 60%
:align: center
```

Funkcija $f$ zavzame vse pozitivne vrednosti, zato $g$ zavzame vse negativne vrednosti:

$$
D_g = \mathbb{R} \setminus \{0\}, \qquad Z_g = (-\infty, 0)
$$

Pri zrcaljenju čez os $x$ se naraščanje spremeni v padanje in obratno. Funkcija $f$ na intervalu $(-\infty, 0)$
narašča, na intervalu $(0, \infty)$ pa pada. Funkcija $g$ zato na intervalu $(-\infty, 0)$ pada, na intervalu
$(0, \infty)$ pa narašča. Asimptoti ostaneta premici $x = 0$ in $y = 0$.
:::

:::{exercise}
:label: potencna-funkcija-premik

Dana je funkcija $g(x) = (x - 1)^{-2} + 2$. Opiši, kako njen graf dobimo iz grafa funkcije $f(x) = x^{-2}$. Zapiši
definicijsko območje, zalogo vrednosti, enačbi asimptot in presečišče grafa z osjo $y$.
:::

:::{solution} potencna-funkcija-premik
:class: dropdown

Funkcija je oblike $g(x) = (x - p)^{-2} + q$ s $p = 1$ in $q = 2$. Graf funkcije $g$ dobimo tako, da graf funkcije
$f(x) = x^{-2}$ premaknemo za $1$ v desno in za $2$ navzgor.

Funkcija $f$ ni definirana v točki $0$, zato $g$ ni definirana v točki $1$. Funkcija $f$ zavzame vse pozitivne
vrednosti, zato $g$ zavzame vse vrednosti, večje od $2$:

$$
D_g = \mathbb{R} \setminus \{1\}, \qquad Z_g = (2, \infty)
$$

Asimptoti grafa funkcije $f$ sta $x = 0$ in $y = 0$, zato sta asimptoti grafa funkcije $g$ premici $x = 1$ in $y = 2$.

Presečišče z osjo $y$ dobimo pri $x = 0$:

$$
g(0) = (0 - 1)^{-2} + 2 = \frac{1}{(-1)^2} + 2 = 3
$$

Graf seka os $y$ v točki $(0, 3)$.
:::

:::{exercise}
:label: potencna-funkcija-index-graf-predpis

Na sliki je graf funkcije oblike $h(x) = (x - p)^{-2} + q$. Asimptoti sta narisani s črtkano črto. S slike odčitaj
števili $p$ in $q$ ter zapiši predpis funkcije $h$. Izračunaj ničli funkcije $h$ in presečišče njenega grafa z osjo
$y$.

```{image} slike/index-graf-predpis.svg
:alt: Graf funkcije h in njeni asimptoti, narisani s črtkano črto, v koordinatnem sistemu z mrežo.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-graf-predpis
:class: dropdown

Graf funkcije $x^{-2}$ ima asimptoti $x = 0$ in $y = 0$. Graf funkcije $h$ ima asimptoti $x = 2$ in $y = -1$, zato je
nastal s premikom za $2$ v desno in za $1$ navzdol. Torej je $p = 2$ in $q = -1$:

$$
h(x) = (x - 2)^{-2} - 1 = \frac{1}{(x - 2)^2} - 1
$$

Ničli dobimo iz enačbe $h(x) = 0$:

$$
\frac{1}{(x - 2)^2} = 1 \quad \Rightarrow \quad (x - 2)^2 = 1 \quad \Rightarrow \quad x - 2 = 1 \ \text{ali} \ x - 2 = -1
$$

Ničli sta $x_1 = 1$ in $x_2 = 3$, kar se ujema s sliko.

Presečišče z osjo $y$ dobimo pri $x = 0$:

$$
h(0) = \frac{1}{(0 - 2)^2} - 1 = \frac{1}{4} - 1 = -\frac{3}{4}
$$

Funkcija je $h(x) = (x - 2)^{-2} - 1$. Njeni ničli sta $1$ in $3$, graf seka os $y$ v točki $\left(0, -\frac{3}{4}\right)$.
:::

:::{exercise}
:label: potencna-funkcija-index-neenacba

Reši enačbo $x^3 = x^{-1}$. Nato v isti koordinatni sistem nariši grafa funkcij $f(x) = x^3$ in $g(x) = x^{-1}$ in z
njuno pomočjo reši neenačbo $x^3 > x^{-1}$.

```{image} slike/index-neenacba.svg
:alt: Prazen pravokotni koordinatni sistem z mrežo, na obeh oseh od −5 do 5.
:width: 60%
:align: center
```
:::

:::{solution} potencna-funkcija-index-neenacba
:class: dropdown

Enačba ima smisel le za $x \neq 0$. Zapišemo $x^{-1} = \frac{1}{x}$ in enačbo pomnožimo z $x$:

$$
x^4 = 1 \quad \Rightarrow \quad x^4 - 1 = 0 \quad \Rightarrow \quad (x^2 - 1)(x^2 + 1) = 0
$$

Ker je $x^2 + 1 > 0$, mora biti $x^2 = 1$. Rešitvi enačbe sta $x_1 = -1$ in $x_2 = 1$, grafa se torej sekata v točkah
$A(-1, -1)$ in $B(1, 1)$.

```{image} slike/index-neenacba-resitev.svg
:alt: Graf funkcije f(x) = x^3 in graf funkcije g(x) = 1/x, ki se sekata v točkah A(−1, −1) in B(1, 1).
:width: 60%
:align: center
```

Neenačba $x^3 > x^{-1}$ velja tam, kjer graf funkcije $f$ leži nad grafom funkcije $g$. S slike razberemo, da je to
na intervalih $(-1, 0)$ in $(1, \infty)$. Rezultat preverimo z izbranima številoma:

- pri $x = -\frac{1}{2}$ je $f\left(-\frac{1}{2}\right) = -\frac{1}{8}$ in $g\left(-\frac{1}{2}\right) = -2$, zato
  neenačba velja,
- pri $x = \frac{1}{2}$ je $f\left(\frac{1}{2}\right) = \frac{1}{8}$ in $g\left(\frac{1}{2}\right) = 2$, zato
  neenačba ne velja.

Rešitvi enačbe sta $x = -1$ in $x = 1$. Neenačba velja za $x \in (-1, 0) \cup (1, \infty)$.
:::