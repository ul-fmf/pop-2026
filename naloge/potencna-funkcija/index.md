# Potenčne funkcije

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

**Naravni lihi eksponent** ($n = 1, 3, 5, \ldots$):

- definicijsko območje in zaloga vrednosti sta $\mathbb{R}$,
- funkcija je liha, njen graf je simetričen glede na koordinatno izhodišče in poteka skozi točki $(-1, -1)$ in $(0, 0)$,
- funkcija povsod narašča.

**Negativni sodi eksponent** ($n = -2, -4, \ldots$):

- definicijsko območje je $\mathbb{R} \setminus \{0\}$, zaloga vrednosti je $(0, \infty)$,
- funkcija je soda, njen graf poteka skozi točko $(-1, 1)$,
- na intervalu $(-\infty, 0)$ narašča, na intervalu $(0, \infty)$ pada,
- premica $x = 0$ je navpična asimptota (pol), premica $y = 0$ je vodoravna asimptota.

**Negativni lihi eksponent** ($n = -1, -3, \ldots$):

- definicijsko območje in zaloga vrednosti sta $\mathbb{R} \setminus \{0\}$,
- funkcija je liha, njen graf poteka skozi točko $(-1, -1)$,
- na intervalu $(-\infty, 0)$ in na intervalu $(0, \infty)$ pada,
- premica $x = 0$ je navpična asimptota (pol), premica $y = 0$ je vodoravna asimptota.

## Premik grafa

Graf funkcije $g(x) = (x - p)^n + q$ dobimo tako, da graf funkcije $f(x) = x^n$ premaknemo za $p$ v smeri osi $x$ in
za $q$ v smeri osi $y$. Če ima $f$ asimptoti $x = 0$ in $y = 0$, ima $g$ asimptoti $x = p$ in $y = q$.

## Naloge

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
:label: potencna-funkcija-primerjava

Brez računanja vrednosti ugotovi, katero od števil je večje.

1. $1{,}3^5$ ali $1{,}2^5$
2. $(-3)^3$ ali $(-2)^3$
3. $(-0{,}5)^{-2}$ ali $(-0{,}4)^{-2}$
:::

:::{solution} potencna-funkcija-primerjava
:class: dropdown

Pri vsakem paru imata števili enak eksponent, zato ju primerjamo z naraščanjem ali padanjem potenčne funkcije.

1. Funkcija $f(x) = x^5$ ima lihi eksponent in povsod narašča. Ker je $1{,}3 > 1{,}2$, je $1{,}3^5 > 1{,}2^5$.
2. Funkcija $f(x) = x^3$ povsod narašča. Ker je $-3 < -2$, je $(-3)^3 < (-2)^3$. Večje je število $(-2)^3$.
3. Funkcija $f(x) = x^{-2}$ ima negativni sodi eksponent in na intervalu $(-\infty, 0)$ narašča. Ker je
   $-0{,}5 < -0{,}4$, je $(-0{,}5)^{-2} < (-0{,}4)^{-2}$. Večje je število $(-0{,}4)^{-2}$.
:::

:::{exercise}
:label: potencna-funkcija-presecisca

Izračunaj presečišča grafov funkcij $f(x) = x^3$ in $g(x) = x$.
:::

:::{solution} potencna-funkcija-presecisca
:class: dropdown

V presečiščih imata funkciji enako vrednost, zato rešimo enačbo $x^3 = x$:

$$
x^3 - x = 0 \quad \Rightarrow \quad x(x^2 - 1) = 0 \quad \Rightarrow \quad x(x - 1)(x + 1) = 0
$$

Rešitve so $x_1 = -1$, $x_2 = 0$ in $x_3 = 1$. Pripadajoče vrednosti izračunamo z $g(x) = x$. Grafa se sekata v
točkah $(-1, -1)$, $(0, 0)$ in $(1, 1)$.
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
:label: potencna-funkcija-besedilna-kocka

Prostornina kocke je potenčna funkcija dolžine roba: $V(a) = a^3$. Kolikokrat se poveča prostornina kocke, če rob
podvojimo? Kolikšen je rob kocke s prostornino $343\,\mathrm{cm}^3$?
:::

:::{solution} potencna-funkcija-besedilna-kocka
:class: dropdown

Če rob $a$ podvojimo, je nova prostornina

$$
V(2a) = (2a)^3 = 2^3 \cdot a^3 = 8a^3 = 8 \cdot V(a)
$$

Rob kocke s prostornino $343\,\mathrm{cm}^3$ dobimo iz enačbe $a^3 = 343$. Ker je $7^3 = 343$, je $a = 7\,\mathrm{cm}$.

Če rob podvojimo, se prostornina kocke poveča za osemkrat. Kocka s prostornino $343\,\mathrm{cm}^3$ ima rob dolžine
$7\,\mathrm{cm}$.
:::
