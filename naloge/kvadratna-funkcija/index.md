# Kvadratna funkcija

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
:label: kvadratna-funkcija-index-diskriminanta-preglednica

Za vsako kvadratno enačbo v preglednici izračunaj diskriminanto in poišči vse rešitve, tudi kompleksne. Rezultate
vpiši v preglednico.

| Enačba | Diskriminanta | Rešitve |
| --- | --- | --- |
| $x^2 + 8x + 16 = 0$ | | |
| $x^2 + 2x - 15 = 0$ | | |
| $x^2 - 4x + 13 = 0$ | | |

*Prirejeno po:* [Matura 2025, spomladanski rok, pola 1, str. 15, del B, naloga 2](#vir-matura-2025).
:::

:::{solution} kvadratna-funkcija-index-diskriminanta-preglednica
:class: dropdown

Diskriminanto izračunamo po formuli $D = b^2 - 4ac$, rešitve pa po formuli $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$.

- Pri enačbi $x^2 + 8x + 16 = 0$ je $D = 64 - 64 = 0$, zato ima enačba eno dvojno rešitev $x = \frac{-8}{2} = -4$.
  Do enakega rezultata pridemo, če opazimo, da je leva stran popolni kvadrat $(x + 4)^2$.
- Pri enačbi $x^2 + 2x - 15 = 0$ je $D = 4 + 60 = 64$, zato je $x_{1,2} = \frac{-2 \pm 8}{2}$ in rešitvi sta
  $x_1 = 3$ in $x_2 = -5$.
- Pri enačbi $x^2 - 4x + 13 = 0$ je $D = 16 - 52 = -36$. Ker je $\sqrt{-36} = 6i$, sta rešitvi kompleksni:
  $x_{1,2} = \frac{4 \pm 6i}{2} = 2 \pm 3i$.

| Enačba | Diskriminanta | Rešitve |
| --- | --- | --- |
| $x^2 + 8x + 16 = 0$ | $0$ | $x_1 = x_2 = -4$ |
| $x^2 + 2x - 15 = 0$ | $64$ | $x_1 = 3$, $x_2 = -5$ |
| $x^2 - 4x + 13 = 0$ | $-36$ | $x_1 = 2 + 3i$, $x_2 = 2 - 3i$ |
:::

:::{exercise}
:label: kvadratna-funkcija-index-kompleksna-resitev

Kompleksno število $-2 + 3i$ je ena od rešitev kvadratne enačbe $x^2 + 4x + c = 0$, kjer je $c$ realno število.

1. Izračunaj $c$ in zapiši drugo rešitev enačbe.
2. Za katera realna števila $c$ enačba $x^2 + 4x + c = 0$ nima realnih rešitev?

*Prirejeno po:* [Matura 2021, jesenski rok, pola 1, str. 14, del B, naloga 1](#vir-matura-2021).
:::

:::{solution} kvadratna-funkcija-index-kompleksna-resitev
:class: dropdown

1. Število $-2 + 3i$ vstavimo v enačbo. Najprej izračunamo kvadrat:

   $$
   (-2 + 3i)^2 = 4 - 12i + 9i^2 = -5 - 12i
   $$

   Enačba se glasi

   $$
   -5 - 12i + 4(-2 + 3i) + c = 0
   $$

   Dobimo $-13 + c = 0$, torej $c = 13$. Enačba je $x^2 + 4x + 13 = 0$. Njena diskriminanta je
   $D = 16 - 52 = -36$, zato je

   $$
   x_{1,2} = \frac{-4 \pm 6i}{2} = -2 \pm 3i
   $$

   Druga rešitev je $-2 - 3i$. Je konjugirana prvi rešitvi, kar velja za vsako kvadratno enačbo z realnimi
   koeficienti in negativno diskriminanto.

2. Enačba nima realnih rešitev, ko je diskriminanta negativna:

   $$
   D = 16 - 4c < 0
   $$

   Dobimo $4c > 16$, torej $c > 4$. Enačba nima realnih rešitev za $c \in (4, \infty)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-vieta-vsota

Dana je kvadratna enačba $2x^2 + mx - 5 = 0$, kjer je $m$ realno število.

1. Izračunaj $m$, da bo vsota rešitev enačbe enaka $3$.
2. Pokaži, da ima enačba pri vsakem realnem številu $m$ dve različni realni rešitvi.

*Prirejeno po:* [Matura 2023, jesenski rok, pola 2, str. 12, del A, naloga 8](#vir-matura-2023b).
:::

:::{solution} kvadratna-funkcija-index-vieta-vsota
:class: dropdown

1. Po Vietovi formuli je vsota rešitev enačbe $ax^2 + bx + c = 0$ enaka $-\frac{b}{a}$. Za našo enačbo velja

   $$
   x_1 + x_2 = -\frac{m}{2} = 3
   $$

   Dobimo $m = -6$. Preverimo: enačba $2x^2 - 6x - 5 = 0$ ima diskriminanto $D = 36 + 40 = 76$ in rešitvi

   $$
   x_{1,2} = \frac{6 \pm \sqrt{76}}{4} = \frac{3 \pm \sqrt{19}}{2}
   $$

   Njuna vsota je res $3$.

2. Diskriminanta enačbe je

   $$
   D = m^2 - 4 \cdot 2 \cdot (-5) = m^2 + 40
   $$

   Ker je $m^2 \geq 0$, je $D \geq 40 > 0$ za vsak realni $m$. Enačba ima zato vedno dve različni realni rešitvi.
:::

:::{exercise}
:label: kvadratna-funkcija-index-temenska-oblika

Dana je kvadratna funkcija $f(x) = 4x^2 - 4x - 3$. Izračunaj ničli, koordinati temena in začetno vrednost funkcije
ter nariši njen graf. Funkcijo zapiši še v temenski obliki.

*Prirejeno po:* [Matura 2026, spomladanski rok, pola 1, str. 15, del B, naloga 2](#vir-matura-2026).
:::

:::{solution} kvadratna-funkcija-index-temenska-oblika
:class: dropdown

Ničli sta rešitvi enačbe $4x^2 - 4x - 3 = 0$. Diskriminanta je $D = 16 + 48 = 64$, zato je

$$
x_{1,2} = \frac{4 \pm 8}{8}
$$

Ničli sta $x_1 = \frac{3}{2}$ in $x_2 = -\frac{1}{2}$.

Koordinati temena sta

$$
p = -\frac{b}{2a} = \frac{4}{8} = \frac{1}{2}, \qquad q = f\left(\frac{1}{2}\right) = 1 - 2 - 3 = -4
$$

Teme je $T\left(\frac{1}{2}, -4\right)$. Začetna vrednost je $f(0) = -3$.

Vodilni koeficient je pozitiven, zato je parabola odprta navzgor. Graf narišemo skozi ničli, teme in začetno
vrednost:

```{image} slike/index-temenska-oblika-resitev.svg
:alt: Parabola, odprta navzgor, z označenima ničlama A in B, temenom T in presečiščem C z osjo y.
:width: 60%
:align: center
```

Temenska oblika je

$$
f(x) = 4\left(x - \frac{1}{2}\right)^2 - 4
$$
:::

:::{exercise}
:label: kvadratna-funkcija-index-graf-koeficienti

Na sliki je graf kvadratne funkcije $f(x) = ax^2 - x + c$. Točke $A$, $B$ in $C$ so presečišča grafa s koordinatnima
osema. S slike razberi potrebne podatke, nato izračunaj koeficienta $a$ in $c$ ter koordinati temena parabole.

```{image} slike/index-graf-koeficienti.svg
:alt: Koordinatni sistem z mrežo, na katerem je narisana parabola, odprta navzdol. Označena so presečišča grafa z osjo x, A in B, ter presečišče z osjo y, C.
:width: 60%
:align: center
```

*Prirejeno po:* [Matura 2023, spomladanski rok, pola 2, str. 11, del A, naloga 5](#vir-matura-2023).
:::

:::{solution} kvadratna-funkcija-index-graf-koeficienti
:class: dropdown

S slike preberemo $A(-4, 0)$, $B(2, 0)$ in $C(0, 4)$. Ker je $f(0) = c$ in graf seka ordinatno os v točki $C$, je
$c = 4$.

Točka $B$ leži na grafu, zato je $f(2) = 0$:

$$
a \cdot 2^2 - 2 + 4 = 0
$$

Dobimo $4a = -2$ in $a = -\frac{1}{2}$. Predpis je $f(x) = -\frac{1}{2}x^2 - x + 4$. Preverimo še točko $A$:
$f(-4) = -8 + 4 + 4 = 0$.

Koordinati temena sta

$$
p = -\frac{b}{2a} = -\frac{-1}{2 \cdot \left(-\frac{1}{2}\right)} = -1, \qquad
q = f(-1) = -\frac{1}{2} + 1 + 4 = \frac{9}{2}
$$

Koeficienta sta $a = -\frac{1}{2}$ in $c = 4$, teme parabole pa je $T\left(-1, \frac{9}{2}\right)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-maksimum-parameter

1. Dana je kvadratna funkcija $f(x) = -x^2 + 6x - 7$. Izračunaj ničli funkcije in točko, v kateri funkcija doseže
   največjo vrednost. Zapiši zalogo vrednosti funkcije.
2. Določi realno število $b$, da bo funkcija $g(x) = -2x^2 + bx + 2026$ dosegla največjo vrednost pri $x = 3$.

*Prirejeno po:* [Matura 2025, jesenski rok, pola 1, str. 19, del B, naloga 6](#vir-matura-2025b).
:::

:::{solution} kvadratna-funkcija-index-maksimum-parameter
:class: dropdown

1. Ničli sta rešitvi enačbe $-x^2 + 6x - 7 = 0$ oziroma $x^2 - 6x + 7 = 0$. Diskriminanta je $D = 36 - 28 = 8$, zato
   je

   $$
   x_{1,2} = \frac{6 \pm \sqrt{8}}{2} = \frac{6 \pm 2\sqrt{2}}{2} = 3 \pm \sqrt{2}
   $$

   Vodilni koeficient je negativen, zato je parabola odprta navzdol in funkcija doseže največjo vrednost v temenu:

   $$
   p = -\frac{6}{2 \cdot (-1)} = 3, \qquad q = f(3) = -9 + 18 - 7 = 2
   $$

   Funkcija doseže največjo vrednost $2$ v točki $T(3, 2)$. Zaloga vrednosti je $(-\infty, 2]$.

2. Funkcija $g$ ima negativen vodilni koeficient, zato doseže največjo vrednost v temenu. Abscisa temena mora biti
   enaka $3$:

   $$
   -\frac{b}{2 \cdot (-2)} = \frac{b}{4} = 3
   $$

   Dobimo $b = 12$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-presecisci-premica

Dani sta kvadratna funkcija $f(x) = -x^2 + 5x - 2$ in linearna funkcija $g(x) = 2x - 6$.

1. Izračunaj presečišči grafov funkcij $f$ in $g$.
2. Za katere vrednosti $x$ leži graf funkcije $f$ nad grafom funkcije $g$?

*Prirejeno po:* [Matura 2024, spomladanski rok, pola 2, str. 14, del B, naloga 1](#vir-matura-2024).
:::

:::{solution} kvadratna-funkcija-index-presecisci-premica
:class: dropdown

1. V presečiščih imata funkciji enaki vrednosti:

   $$
   -x^2 + 5x - 2 = 2x - 6
   $$

   Preuredimo v $-x^2 + 3x + 4 = 0$ in pomnožimo z $-1$:

   $$
   x^2 - 3x - 4 = (x - 4)(x + 1) = 0
   $$

   Dobimo $x_1 = 4$ in $x_2 = -1$. Ordinati izračunamo z linearno funkcijo: $g(4) = 2$ in $g(-1) = -8$. Presečišči
   sta $P_1(4, 2)$ in $P_2(-1, -8)$.

2. Graf funkcije $f$ leži nad grafom funkcije $g$, ko je $f(x) > g(x)$, torej $-x^2 + 3x + 4 > 0$ oziroma
   $x^2 - 3x - 4 < 0$. Parabola $y = x^2 - 3x - 4$ je odprta navzgor in ima ničli $-1$ in $4$, zato je negativna
   med ničlama.

   Graf funkcije $f$ leži nad grafom funkcije $g$ za $x \in (-1, 4)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-graf-tangenta

Dana je kvadratna funkcija $f(x) = 2x^2 + 4x$.

1. Izračunaj ničli funkcije in koordinati temena ter nariši graf funkcije.
2. Določi število $n$, da bo premica $y = 2x + n$ tangenta na graf funkcije $f$, in izračunaj koordinati
   dotikališča.

*Prirejeno po:* [Matura 2022, jesenski rok, pola 2, str. 14, del B, naloga 1](#vir-matura-2022b).
:::

:::{solution} kvadratna-funkcija-index-graf-tangenta
:class: dropdown

1. Ničli dobimo z izpostavljanjem: $2x^2 + 4x = 2x(x + 2) = 0$, zato sta ničli $x_1 = 0$ in $x_2 = -2$. Teme leži na
   sredini med ničlama, pri $p = -1$, njegova ordinata pa je $q = f(-1) = 2 - 4 = -2$. Teme je $T(-1, -2)$.

   Vodilni koeficient je pozitiven, zato je parabola odprta navzgor.

   ```{image} slike/index-graf-tangenta-resitev.svg
   :alt: Parabola, odprta navzgor, z ničlama A in B ter temenom T. Premica se parabole dotika v točki P.
   :width: 60%
   :align: center
   ```

2. Premica je tangenta, ko ima s parabolo natanko eno skupno točko. Izenačimo predpisa:

   $$
   2x^2 + 4x = 2x + n
   $$

   Preuredimo v $2x^2 + 2x - n = 0$. Enačba ima eno (dvojno) rešitev, ko je njena diskriminanta enaka $0$:

   $$
   D = 2^2 - 4 \cdot 2 \cdot (-n) = 4 + 8n = 0
   $$

   Dobimo $n = -\frac{1}{2}$. Dvojna rešitev enačbe je $x = -\frac{2}{2 \cdot 2} = -\frac{1}{2}$, ordinata dotikališča
   pa $y = 2 \cdot \left(-\frac{1}{2}\right) - \frac{1}{2} = -\frac{3}{2}$.

   Premica $y = 2x - \frac{1}{2}$ je tangenta na graf funkcije $f$ v dotikališču
   $P\left(-\frac{1}{2}, -\frac{3}{2}\right)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-diskriminanta-pogoji

Graf kvadratne funkcije $f(x) = ax^2 + bx + c$ seka ordinatno os v točki $(0, 3)$, ena od ničel funkcije je $-1$,
diskriminanta funkcije pa je enaka $16$. Zapiši predpise vseh funkcij s temi lastnostmi in za vsako izračunaj obe
ničli.

*Prirejeno po:* [Matura 2022, spomladanski rok, pola 1, str. 19, del B, naloga 6](#vir-matura-2022).
:::

:::{solution} kvadratna-funkcija-index-diskriminanta-pogoji
:class: dropdown

Iz $f(0) = 3$ sledi $c = 3$. Ker je $-1$ ničla, je $f(-1) = 0$:

$$
a - b + 3 = 0
$$

zato je $b = a + 3$. To vstavimo v pogoj za diskriminanto:

$$
D = b^2 - 4ac = (a + 3)^2 - 12a = a^2 - 6a + 9 = (a - 3)^2 = 16
$$

Dobimo $a - 3 = 4$ ali $a - 3 = -4$, torej $a = 7$ ali $a = -1$.

- Pri $a = 7$ je $b = 10$ in $f(x) = 7x^2 + 10x + 3$. Ničli sta $x_{1,2} = \frac{-10 \pm 4}{14}$, torej $x_1 = -1$
  in $x_2 = -\frac{3}{7}$.
- Pri $a = -1$ je $b = 2$ in $f(x) = -x^2 + 2x + 3$. Ničli sta $x_{1,2} = \frac{-2 \pm 4}{-2}$, torej $x_1 = -1$ in
  $x_2 = 3$.

Pogojem ustrezata funkciji $f(x) = 7x^2 + 10x + 3$ z ničlama $-1$ in $-\frac{3}{7}$ ter $f(x) = -x^2 + 2x + 3$ z
ničlama $-1$ in $3$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-predor-tovornjak

Predor ima v prečnem prerezu obliko parabole. Ob tleh je širok $6\,\mathrm{m}$, na sredini pa visok $5\,\mathrm{m}$.
Kako visok je lahko tovornjak s pravokotnim prečnim prerezom, ki je širok $2{,}4\,\mathrm{m}$, da lahko zapelje skozi
predor po njegovi sredini? Na sliki je enota na oseh $1\,\mathrm{m}$.

```{image} slike/index-predor-tovornjak.svg
:alt: Prečni prerez predora v obliki parabole nad osjo x, simetričen glede na os y. Pod parabolo je pravokotnik, ki ponazarja prečni prerez tovornjaka.
:width: 60%
:align: center
```

*Prirejeno po:* [Matura 2024, jesenski rok, pola 1, str. 19, del B, naloga 6](#vir-matura-2024b).
:::

:::{solution} kvadratna-funkcija-index-predor-tovornjak
:class: dropdown

Koordinatni sistem postavimo kot na sliki: abscisna os leži na tleh, ordinatna os pa je simetrijska os predora.
Parabola ima ničli $-3$ in $3$ ter teme $T(0, 5)$. Zapišemo jo v razcepni obliki:

$$
f(x) = a(x - 3)(x + 3) = a(x^2 - 9)
$$

Iz $f(0) = 5$ dobimo $-9a = 5$ in $a = -\frac{5}{9}$, zato je

$$
f(x) = -\frac{5}{9}x^2 + 5
$$

Tovornjak pelje po sredini, zato njegova stranska robova ležita pri $x = -1{,}2$ in $x = 1{,}2$. Zgornja oglišča
prereza tovornjaka morajo ležati pod parabolo ali na njej. Višina predora na tem mestu je

$$
f(1{,}2) = -\frac{5}{9} \cdot 1{,}44 + 5 = -0{,}8 + 5 = 4{,}2
$$

Tovornjak je lahko visok največ $4{,}2\,\mathrm{m}$.
:::
