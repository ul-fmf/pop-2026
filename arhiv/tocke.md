# Točke v koordinatnem sistemu

:::{exercise}
:label: koordinatni-sistem-tocke-branje

V koordinatnem sistemu so narisane točke $A$, $B$, $C$, $D$ in $E$. Zapiši njihove koordinate. Za vsako točko
povej, v katerem kvadrantu leži, oziroma na kateri koordinatni osi leži.

```{image} slike/tocke-branje.svg
:alt: Koordinatni sistem z mrežo, na katerem je narisanih pet točk, označenih s črkami A, B, C, D in E.
:width: 60%
:align: center
```
:::

:::{solution} koordinatni-sistem-tocke-branje
:class: dropdown

Abscisa (koordinata $x$) pove, kje leži pravokotna projekcija točke na os $x$. Ordinata
(koordinata $y$) pove, kje leži pravokotna projekcija točke na os $y$. Iz slike preberemo

$$
A(3, 2), \quad B(-4, 1), \quad C(-2, -3), \quad D(4, -2), \quad E(-3, 0)
$$

Kvadrant določimo s predznakoma koordinat:

- točka $A$ ima obe koordinati pozitivni, zato leži v I. kvadrantu,
- točka $B$ ima negativno absciso in pozitivno ordinato, zato leži v II. kvadrantu,
- točka $C$ ima obe koordinati negativni, zato leži v III. kvadrantu,
- točka $D$ ima pozitivno absciso in negativno ordinato, zato leži v IV. kvadrantu,
- točka $E$ ima ordinato $0$, zato ne leži v nobenem kvadrantu, ampak na osi $x$.
:::

:::{exercise}
:label: koordinatni-sistem-tocke-trikotnik-ploscina

Na sliki je trikotnik $ABC$. Iz slike razberi koordinate njegovih oglišč ter izračunaj ploščino in obseg
trikotnika.

```{image} slike/tocke-trikotnik-ploscina.svg
:alt: Koordinatni sistem z mrežo, na katerem je narisan trikotnik ABC. Stranica AB je vzporedna z osjo x.
:width: 60%
:align: center
```
:::

:::{solution} koordinatni-sistem-tocke-trikotnik-ploscina
:class: dropdown

Iz slike preberemo koordinate oglišč:

$$
A(-3, -1), \quad B(3, -1), \quad C(1, 3)
$$

Točki $A$ in $B$ imata enako ordinato, zato je stranica $AB$ vzporedna z osjo $x$. Njena dolžina je razlika abscis:

$$
c = 3 - (-3) = 6
$$

Višina na stranico $AB$ je navpična razdalja točke $C$ od premice skozi $A$ in $B$, torej razlika ordinat:

$$
v_c = 3 - (-1) = 4
$$

Ploščina trikotnika je

$$
S = \frac{c \cdot v_c}{2} = \frac{6 \cdot 4}{2} = 12
$$

Za obseg potrebujemo še dolžini stranic $BC$ in $AC$, ki ju izračunamo s formulo za razdaljo med točkama:

$$
\begin{aligned}
a &= d(B, C) = \sqrt{(1 - 3)^2 + (3 - (-1))^2} = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5} \\
b &= d(A, C) = \sqrt{(1 - (-3))^2 + (3 - (-1))^2} = \sqrt{16 + 16} = \sqrt{32} = 4\sqrt{2}
\end{aligned}
$$

Obseg trikotnika je

$$
o = a + b + c = 2\sqrt{5} + 4\sqrt{2} + 6 \approx 16{,}13
$$

Ploščina trikotnika $ABC$ je $12$, obseg pa $6 + 4\sqrt{2} + 2\sqrt{5} \approx 16{,}13$.
:::
