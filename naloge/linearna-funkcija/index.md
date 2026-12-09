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
:label: linearna-funkcija-index-taksi

Taksi zaračuna začetno ceno $3\,€$ in $1{,}20\,€$ za vsak prevožen kilometer. Drugo podjetje zaračuna $1{,}50\,€$ za
kilometer, začetne cene pa nima. Pri kolikšni razdalji sta ceni enaki? Katero podjetje je ceneje pri daljših poteh?
:::

:::{solution} linearna-funkcija-index-taksi
:class: dropdown

Cena prvega podjetja za $x$ prevoženih kilometrov je $c_1(x) = 3 + 1{,}2x$, cena drugega pa $c_2(x) = 1{,}5x$. Ceni sta
enaki, ko je $c_1(x) = c_2(x)$:

$$
3 + 1{,}2x = 1{,}5x
$$

Dobimo $0{,}3x = 3$, torej $x = 10$.

Pri daljših poteh je ceneje prvo podjetje, ker ima manjši smerni koeficient: pri $20\,\mathrm{km}$ je na primer
$c_1(20) = 27\,€$ in $c_2(20) = 30\,€$.

Ceni sta enaki pri $10\,\mathrm{km}$, pri daljših poteh pa je ceneje prvo podjetje.
:::
