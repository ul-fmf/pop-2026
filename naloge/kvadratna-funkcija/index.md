# Kvadratna funkcija

Test 1 2 3

## Formule

### Oblike zapisa kvadratne funkcije

Splošna oblika, kjer so $a, b, c \in \mathbb{R}$ in $a \neq 0$:

$$
f(x) = ax^2 + bx + c
$$

Temenska oblika, kjer je $T(p, q)$ teme parabole:

$$
f(x) = a(x - p)^2 + q
$$

Ničelna oblika, kjer sta $x_1$ in $x_2$ ničli funkcije:

$$
f(x) = a(x - x_1)(x - x_2)
$$

Iz splošne oblike dobimo temensko obliko z dopolnjevanjem do popolnega kvadrata:

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
$$

### Diskriminanta in ničle

Diskriminanta:

$$
D = b^2 - 4ac
$$

Ničli kvadratne funkcije:

$$
x_{1,2} = \frac{-b \pm \sqrt{D}}{2a} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

- Če je $D > 0$, ima funkcija dve različni realni ničli.
- Če je $D = 0$, ima funkcija eno dvojno realno ničlo $x_1 = x_2 = -\frac{b}{2a}$.
- Če je $D < 0$, funkcija nima realnih ničel.

Vietovi formuli:

$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}
$$

### Teme in lastnosti grafa

Koordinati temena $T(p, q)$:

$$
p = -\frac{b}{2a}, \qquad q = -\frac{D}{4a} = f(p)
$$

- Os simetrije parabole je premica $x = p$.
- Graf seka ordinatno os v točki $(0, c)$, saj je $f(0) = c$.
- Če je $a > 0$, je parabola odprta navzgor, funkcija ima v temenu najmanjšo vrednost $q$ in njena zaloga vrednosti
  je $[q, \infty)$.
- Če je $a < 0$, je parabola odprta navzdol, funkcija ima v temenu največjo vrednost $q$ in njena zaloga vrednosti
  je $(-\infty, q]$.
- Če ima funkcija realni ničli, leži $p$ na sredini med njima: $p = \frac{x_1 + x_2}{2}$.

### Presečišča parabole in premice

Presečišča parabole $y = ax^2 + bx + c$ in premice $y = kx + n$ dobimo, ko rešimo enačbo

$$
ax^2 + bx + c = kx + n
$$

Glede na diskriminanto $D$ te kvadratne enačbe je premica:

- sekanta (dve presečišči), če je $D > 0$,
- tangenta (eno dotikališče), če je $D = 0$,
- mimobežnica (nobenega presečišča), če je $D < 0$.

## Naloga

:::{exercise}
:label: kvadratna-funkcija-index-oblike-zapisa

Dana je kvadratna funkcija $f(x) = 2x^2 - 8x + 6$. Zapiši jo v temenski in ničelni obliki, izračunaj presečišče
njenega grafa z ordinatno osjo in določi njeno zalogo vrednosti.
:::

:::{solution} kvadratna-funkcija-index-oblike-zapisa
:class: dropdown

Koeficienti funkcije so $a = 2$, $b = -8$ in $c = 6$. Najprej izračunamo diskriminanto:

$$
D = b^2 - 4ac = (-8)^2 - 4 \cdot 2 \cdot 6 = 64 - 48 = 16
$$

Koordinati temena $T(p, q)$ sta

$$
p = -\frac{b}{2a} = -\frac{-8}{2 \cdot 2} = 2, \qquad q = -\frac{D}{4a} = -\frac{16}{4 \cdot 2} = -2
$$

Teme je $T(2, -2)$, zato je temenska oblika funkcije

$$
f(x) = 2(x - 2)^2 - 2
$$

Ker je $D > 0$, ima funkcija dve realni ničli:

$$
x_{1,2} = \frac{-b \pm \sqrt{D}}{2a} = \frac{8 \pm 4}{4}
$$

Dobimo $x_1 = 1$ in $x_2 = 3$, zato je ničelna oblika funkcije

$$
f(x) = 2(x - 1)(x - 3)
$$

Graf seka ordinatno os v točki $(0, c)$, torej v točki $(0, 6)$.

Ker je $a = 2 > 0$, je parabola odprta navzgor in funkcija ima v temenu najmanjšo vrednost $q = -2$. Zaloga vrednosti
funkcije je $[-2, \infty)$.
:::
