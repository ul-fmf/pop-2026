# Kvadratna funkcija

## Formule

### Oblike predpisa kvadratne funkcije

Splošna oblika, kjer so $a, b, c \in \mathbb{R}$ in $a \neq 0$:

$$
f(x) = ax^2 + bx + c
$$

Število $a$ je vodilni koeficient, $ax^2$ je vodilni člen, $c$ pa konstantni člen.

Temenska oblika, kjer je $T(p, q)$ teme parabole:

$$
f(x) = a(x - p)^2 + q
$$

Razcepna (ničelna) oblika, kjer sta $x_1$ in $x_2$ ničli funkcije:

$$
f(x) = a(x - x_1)(x - x_2)
$$

Iz splošne oblike dobimo temensko obliko z dopolnjevanjem do popolnega kvadrata:

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}
$$

kjer je $D = b^2 - 4ac$ diskriminanta.

### Diskriminanta in ničle

Ničli funkcije $f(x) = ax^2 + bx + c$ sta rešitvi kvadratne enačbe $ax^2 + bx + c = 0$.

Diskriminanta:

$$
D = b^2 - 4ac
$$

Rešitvi kvadratne enačbe:

$$
x_{1,2} = \frac{-b \pm \sqrt{D}}{2a} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

- Če je $D > 0$, ima enačba dve različni realni rešitvi, funkcija pa dve različni realni ničli.
- Če je $D = 0$, ima enačba eno dvojno realno rešitev $x_1 = x_2 = -\frac{b}{2a}$.
- Če je $D < 0$, enačba nima realnih rešitev, funkcija pa nima realnih ničel. Enačba ima takrat dve konjugirano
  kompleksni rešitvi:

$$
x_{1,2} = \frac{-b \pm i\sqrt{-D}}{2a}
$$

Vietovi formuli:

$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}
$$

### Teme in lastnosti grafa

Koordinati temena $T(p, q)$:

$$
p = -\frac{b}{2a}, \qquad q = -\frac{D}{4a} = f(p)
$$

- Simetrijska os parabole je premica $x = p$.
- Graf seka ordinatno os v točki $(0, c)$, saj je $f(0) = c$. Število $c$ je začetna vrednost funkcije.
- Če je $a > 0$, je parabola odprta navzgor. Funkcija ima v temenu ekstremno vrednost $q$, ki je njena najmanjša
  vrednost, zaloga vrednosti je $[q, \infty)$. Funkcija pada na intervalu $(-\infty, p]$ in narašča na intervalu
  $[p, \infty)$.
- Če je $a < 0$, je parabola odprta navzdol. Funkcija ima v temenu ekstremno vrednost $q$, ki je njena največja
  vrednost, zaloga vrednosti je $(-\infty, q]$. Funkcija narašča na intervalu $(-\infty, p]$ in pada na intervalu
  $[p, \infty)$.
- Če ima funkcija realni ničli, leži $p$ na sredini med njima: $p = \frac{x_1 + x_2}{2}$.

### Kvadratna neenačba

Neenačbo uredimo tako, da je na desni strani $0$, na levi pa kvadratni izraz $ax^2 + bx + c$. Izračunamo ničli
$x_1 < x_2$ in skiciramo parabolo $y = ax^2 + bx + c$. Če je $a > 0$ in ima parabola dve ničli, velja:

- $ax^2 + bx + c < 0$ za $x \in (x_1, x_2)$, torej med ničlama,
- $ax^2 + bx + c > 0$ za $x \in (-\infty, x_1) \cup (x_2, \infty)$, torej zunaj ničel.

Pri $a < 0$ je obratno. Pri neenačbah z $\leq$ ali $\geq$ k rešitvam dodamo še ničli.

Rešitve sistema neenačb so števila, ki ustrezajo vsem neenačbam hkrati, zato je množica rešitev sistema presek množic
rešitev posameznih neenačb.

### Presečišča parabole s premico ali drugo parabolo

Presečišča parabole $y = ax^2 + bx + c$ in premice $y = kx + n$ dobimo, ko rešimo enačbo

$$
ax^2 + bx + c = kx + n
$$

Glede na diskriminanto $D$ te kvadratne enačbe je premica:

- sekanta (dve presečišči), če je $D > 0$,
- tangenta (eno dotikališče), če je $D = 0$,
- mimobežnica (nobenega presečišča), če je $D < 0$.

Presečišča dveh parabol dobimo enako, tako da izenačimo njuna predpisa. Če imata paraboli različna vodilna
koeficienta, dobimo kvadratno enačbo in o številu skupnih točk spet odloča njena diskriminanta.

## Naloge

:::{exercise}
:label: kvadratna-funkcija-index-diskriminanta-preglednica

Za vsako kvadratno enačbo v preglednici izračunaj diskriminanto in poišči vse rešitve, tudi kompleksne. Rezultate
vpiši v preglednico.

| Enačba | Diskriminanta | Rešitve |
| --- | --- | --- |
| $x^2 + 8x + 16 = 0$ | | |
| $x^2 + 2x - 15 = 0$ | | |
| $x^2 - 4x + 13 = 0$ | | |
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

:::{exercise}
:label: kvadratna-funkcija-index-prepoznavanje-odvisnosti

V preglednici so vrednosti treh funkcij. Ena od njih je linearna, ena je kvadratna, ena pa opisuje obratno
sorazmerje.

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $60$ | $30$ | $20$ | $15$ | $12$ |
| $g(x)$ | $14$ | $11$ | $8$ | $5$ | $2$ |
| $h(x)$ | $0$ | $3$ | $10$ | $21$ | $36$ |

1. Ugotovi, katera funkcija je linearna, katera je kvadratna in katera opisuje obratno sorazmerje. Odgovor utemelji.
2. Zapiši predpis kvadratne funkcije iz preglednice v splošni obliki ter navedi njen vodilni in konstantni člen.
3. Kocka ima rob dolžine $a$. Katera od naslednjih količin je kvadratno odvisna od $a$: vsota dolžin vseh robov kocke,
   površina kocke ali prostornina kocke?
:::

:::{solution} kvadratna-funkcija-index-prepoznavanje-odvisnosti
:class: dropdown

1. Pri funkciji $f$ je produkt $x \cdot f(x)$ vedno enak $60$, saj je
   $1 \cdot 60 = 2 \cdot 30 = 3 \cdot 20 = 4 \cdot 15 = 5 \cdot 12$. Funkcija $f$ opisuje obratno sorazmerje.

   Pri funkciji $g$ se vrednost zmanjša za $3$ vsakič, ko se $x$ poveča za $1$. Razlike zaporednih vrednosti so enake,
   zato je funkcija $g$ linearna.

   Kvadratna je torej funkcija $h$. Razlike njenih zaporednih vrednosti so $3$, $7$, $11$ in $15$. Niso enake, vsaka pa
   je za $4$ večja od prejšnje. Za kvadratno funkcijo je značilno prav to, da se pri enakih korakih spremenljivke $x$
   razlike zaporednih vrednosti spreminjajo enakomerno.

2. Predpis kvadratne funkcije v splošni obliki je $h(x) = ax^2 + bx + c$. Iz $h(1) = 0$, $h(2) = 3$ in $h(3) = 10$
   dobimo sistem enačb

   $$
   \begin{aligned}
   a + b + c &= 0 \\
   4a + 2b + c &= 3 \\
   9a + 3b + c &= 10
   \end{aligned}
   $$

   Prvo enačbo odštejemo od druge in drugo od tretje:

   $$
   \begin{aligned}
   3a + b &= 3 \\
   5a + b &= 7
   \end{aligned}
   $$

   Ko enačbi odštejemo, dobimo $2a = 4$, torej $a = 2$. Nato izračunamo $b = 3 - 6 = -3$ in $c = 0 - 2 + 3 = 1$.

   Predpis je $h(x) = 2x^2 - 3x + 1$. Preverimo še preostala stolpca: $h(4) = 32 - 12 + 1 = 21$ in
   $h(5) = 50 - 15 + 1 = 36$. Vodilni člen je $2x^2$, konstantni člen pa $1$.

3. Kocka ima $12$ robov, zato je vsota njihovih dolžin $12a$. Ta odvisnost je linearna. Površino sestavlja $6$
   kvadratov s ploščino $a^2$, zato je površina $6a^2$. Prostornina je $a^3$, kar je potenčna odvisnost s stopnjo $3$.

   Od $a$ je kvadratno odvisna le površina kocke.
:::

:::{exercise}
:label: kvadratna-funkcija-index-dve-paraboli

Dani sta paraboli z enačbama $y = x^2 - 4x + 3$ in $y = -x^2 + 2x + 3$.

1. Izračunaj temeni in presečišči parabol.
2. V prvi enačbi konstantni člen $3$ nadomestimo z realnim številom $n$. Za katere $n$ imata paraboli
   $y = x^2 - 4x + n$ in $y = -x^2 + 2x + 3$ dve skupni točki, za katere eno in za katere nobene?
3. Izračunaj koordinati točke, v kateri se paraboli dotikata.
:::

:::{solution} kvadratna-funkcija-index-dve-paraboli
:class: dropdown

1. Abscisa temena prve parabole je $p = \frac{4}{2} = 2$, ordinata pa $q = 4 - 8 + 3 = -1$. Teme je $T_1(2, -1)$. Pri
   drugi paraboli je $p = -\frac{2}{-2} = 1$ in $q = -1 + 2 + 3 = 4$, zato je teme $T_2(1, 4)$.

   V presečiščih imata paraboli enaki ordinati:

   $$
   x^2 - 4x + 3 = -x^2 + 2x + 3
   $$

   Preuredimo v

   $$
   2x^2 - 6x = 2x(x - 3) = 0
   $$

   Dobimo $x_1 = 0$ in $x_2 = 3$. Ordinati izračunamo iz prve enačbe: pri $x = 0$ je $y = 3$, pri $x = 3$ pa
   $y = 9 - 12 + 3 = 0$. Presečišči sta $P_1(0, 3)$ in $P_2(3, 0)$.

2. Enačbi spet izenačimo:

   $$
   x^2 - 4x + n = -x^2 + 2x + 3
   $$

   Dobimo kvadratno enačbo $2x^2 - 6x + n - 3 = 0$. Število skupnih točk je odvisno od njene diskriminante:

   $$
   D = (-6)^2 - 4 \cdot 2 \cdot (n - 3) = 60 - 8n
   $$

   - Paraboli imata dve skupni točki, če je $D > 0$, torej za $n < \frac{15}{2}$.
   - Paraboli imata eno skupno točko, če je $D = 0$, torej za $n = \frac{15}{2}$.
   - Paraboli nimata skupnih točk, če je $D < 0$, torej za $n > \frac{15}{2}$.

   Rezultat se ujema s prvim delom naloge: pri $n = 3$ imata paraboli dve presečišči.

3. Paraboli se dotikata pri $n = \frac{15}{2}$. Takrat ima enačba $2x^2 - 6x + \frac{9}{2} = 0$ dvojno rešitev
   $x = \frac{6}{4} = \frac{3}{2}$. Ordinato izračunamo iz druge enačbe:

   $$
   y = -\frac{9}{4} + 3 + 3 = \frac{15}{4}
   $$

   Paraboli se dotikata v točki $P\left(\frac{3}{2}, \frac{15}{4}\right)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-met-zoge

Nina stoji na igrišču in vrže žogo navpično navzgor. Višino žoge nad tlemi v metrih opisuje funkcija
$h(t) = -5t^2 + 9t + 2$, kjer je $t$ čas v sekundah od trenutka, ko žoga zapusti Ninine roke.

1. Na kateri višini žoga zapusti Ninine roke?
2. Kdaj doseže žoga največjo višino in kolikšna je ta višina?
3. Koliko časa je žoga več kot $4{,}8\,\mathrm{m}$ nad tlemi?
4. Čez koliko časa žoga pade na tla?
5. Izračunaj $h(3)$ in presodi, ali je rezultat smiseln. Za katere čase $t$ lahko model uporabimo? Navedi še en
   razlog, zakaj se lahko dejanska višina žoge razlikuje od izračunane.
:::

:::{solution} kvadratna-funkcija-index-met-zoge
:class: dropdown

1. Žoga zapusti roke ob času $t = 0$. Ker je $h(0) = 2$, je takrat na višini $2\,\mathrm{m}$.

2. Vodilni koeficient je negativen, zato funkcija doseže največjo vrednost v temenu:

   $$
   p = -\frac{9}{2 \cdot (-5)} = 0{,}9, \qquad q = h(0{,}9) = -4{,}05 + 8{,}1 + 2 = 6{,}05
   $$

   Žoga doseže največjo višino $6{,}05\,\mathrm{m}$ po $0{,}9\,\mathrm{s}$.

3. Rešimo kvadratno neenačbo $h(t) > 4{,}8$:

   $$
   -5t^2 + 9t + 2 > 4{,}8
   $$

   Preuredimo jo v $5t^2 - 9t + 2{,}8 < 0$. Diskriminanta je $D = 81 - 56 = 25$, zato sta ničli leve strani

   $$
   t_{1,2} = \frac{9 \pm 5}{10}
   $$

   torej $t_1 = 0{,}4$ in $t_2 = 1{,}4$. Parabola $y = 5t^2 - 9t + 2{,}8$ je odprta navzgor, zato je leva stran neenačbe
   negativna med ničlama, to je za $t \in (0{,}4; 1{,}4)$.

   Žoga je več kot $4{,}8\,\mathrm{m}$ nad tlemi $1\,\mathrm{s}$.

4. Na tleh je višina žoge enaka $0$, zato rešimo enačbo $-5t^2 + 9t + 2 = 0$. Diskriminanta je $D = 81 + 40 = 121$, zato
   je

   $$
   t_{1,2} = \frac{-9 \pm 11}{-10}
   $$

   Dobimo $t_1 = -0{,}2$ in $t_2 = 2$. Negativna rešitev ni smiselna, ker čas merimo od trenutka meta.

   Žoga pade na tla čez $2\,\mathrm{s}$.

5. Izračunamo $h(3) = -45 + 27 + 2 = -16$. Rezultat ni smiseln, ker bi bila žoga $16\,\mathrm{m}$ pod tlemi. Ob času
   $t = 3$ je žoga že padla na tla in model ne velja več. Uporabimo ga lahko le od meta do padca na tla, torej za
   $t \in [0, 2]$.

   Dejanska višina se lahko razlikuje od izračunane, ker model ne upošteva zračnega upora.
:::

:::{exercise}
:label: kvadratna-funkcija-index-tri-oblike

Kvadratna funkcija $f$ ima pri $x = -1$ ekstremno vrednost $8$, ena od njenih ničel pa je $1$.

1. Zapiši predpis funkcije $f$ v temenski, splošni in razcepni (ničelni) obliki.
2. Ali je ekstremna vrednost največja ali najmanjša vrednost funkcije? Zapiši zalogo vrednosti funkcije.
3. Na katerem intervalu funkcija narašča in na katerem pada?
4. Za katera realna števila $x$ so vrednosti funkcije pozitivne?
:::

:::{solution} kvadratna-funkcija-index-tri-oblike
:class: dropdown

1. Funkcija doseže ekstremno vrednost v temenu, zato je teme $T(-1, 8)$. Temenska oblika je

   $$
   f(x) = a(x + 1)^2 + 8
   $$

   Ker je $1$ ničla, je $f(1) = 0$:

   $$
   a \cdot 2^2 + 8 = 0
   $$

   Dobimo $4a = -8$ in $a = -2$. Temenska oblika je $f(x) = -2(x + 1)^2 + 8$.

   Splošno obliko dobimo, ko kvadrat razvijemo:

   $$
   f(x) = -2(x^2 + 2x + 1) + 8 = -2x^2 - 4x + 6
   $$

   Za razcepno obliko potrebujemo še drugo ničlo. Teme leži na sredini med ničlama, zato je druga ničla enako daleč
   od $-1$ kot prva, le na drugi strani: $x_2 = -1 - 2 = -3$. Razcepna oblika je

   $$
   f(x) = -2(x - 1)(x + 3)
   $$

   Preverimo: $-2(x - 1)(x + 3) = -2(x^2 + 2x - 3) = -2x^2 - 4x + 6$.

2. Vodilni koeficient je negativen, zato je parabola odprta navzdol. Ekstremna vrednost $8$ je največja vrednost
   funkcije, zaloga vrednosti pa je $(-\infty, 8]$.

3. Parabola je odprta navzdol in ima teme pri $x = -1$. Levo od temena graf narašča, desno od njega pada. Funkcija
   narašča na intervalu $(-\infty, -1]$ in pada na intervalu $[-1, \infty)$.

4. Parabola je odprta navzdol, zato so vrednosti funkcije pozitivne med ničlama $-3$ in $1$. Vrednosti funkcije so
   pozitivne za $x \in (-3, 1)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-pasnik

Kmet želi ob ravnem bregu reke ograditi pravokoten pašnik. Ob reki ograje ne potrebuje, za preostale tri stranice pa
ima na voljo $200\,\mathrm{m}$ ograje. Meter ograje stane $8$ €. Na pašniku bo posejal travo, ki stane $0{,}30$ € za
kvadratni meter.

1. Naj bo $x$ dolžina stranice pašnika, ki je pravokotna na reko. Zapiši ploščino pašnika kot funkcijo $x$. Za katere
   vrednosti $x$ je ta funkcija smiselna?
2. Kako dolgi naj bosta stranici pašnika, da bo njegova ploščina največja? Kolikšna je ta ploščina?
3. Koliko bo kmet plačal za ograjo in travo, če bo ogradil pašnik z največjo ploščino?
:::

:::{solution} kvadratna-funkcija-index-pasnik
:class: dropdown

1. Dve stranici pašnika sta pravokotni na reko in merita $x$, tretja stranica je vzporedna z reko. Za vse tri
   stranice porabimo $200\,\mathrm{m}$ ograje, zato je stranica ob reki dolga $200 - 2x$. Ploščina pašnika je

   $$
   P(x) = x(200 - 2x) = -2x^2 + 200x
   $$

   Obe stranici morata biti pozitivni, zato je $x > 0$ in $200 - 2x > 0$. Funkcija je smiselna za $x \in (0, 100)$.

2. Ploščina je kvadratna funkcija z negativnim vodilnim koeficientom, zato je največja v temenu:

   $$
   p = -\frac{200}{2 \cdot (-2)} = 50, \qquad q = P(50) = 50 \cdot 100 = 5\,000
   $$

   Stranici, pravokotni na reko, merita $50\,\mathrm{m}$, stranica ob reki pa $200 - 100 = 100\,\mathrm{m}$.
   Pašnik z največjo ploščino meri $50\,\mathrm{m}$ krat $100\,\mathrm{m}$, njegova ploščina pa je
   $5\,000\,\mathrm{m}^2$.

3. Ograja stane $200 \cdot 8 = 1\,600$ €, trava pa $5\,000 \cdot 0{,}30 = 1\,500$ €. Skupaj je to $3\,100$ €.

   Kmet bo za ograjo in travo plačal $3\,100$ €.
:::

:::{exercise}
:label: kvadratna-funkcija-index-sistem-neenacb

*Zahtevnejše znanje: sistem kvadratnih neenačb.*

1. Reši sistem neenačb $x^2 \leq x + 6$ in $x(x - 4) > -3$.
2. Dani sta parabola $y = x^2 + 1$ in premica $y = kx$, kjer je $k$ realno število. Za katere vrednosti $k$ je premica
   mimobežnica parabole, za katere tangenta in za katere sekanta?
:::

:::{solution} kvadratna-funkcija-index-sistem-neenacb
:class: dropdown

1. Rešitve sistema so tista števila, ki ustrezajo obema neenačbama hkrati. Obe neenačbi sta kvadratni neenačbi,
   zato vsako rešimo posebej s pomočjo parabole.

   Prvo neenačbo preuredimo v

   $$
   x^2 - x - 6 = (x - 3)(x + 2) \leq 0
   $$

   Parabola $y = x^2 - x - 6$ je odprta navzgor in ima ničli $-2$ in $3$, zato je med ničlama negativna. Prvi
   neenačbi ustrezajo števila $x \in [-2, 3]$.

   Drugo neenačbo preuredimo v

   $$
   x^2 - 4x + 3 = (x - 1)(x - 3) > 0
   $$

   Parabola $y = x^2 - 4x + 3$ je odprta navzgor in ima ničli $1$ in $3$, zato je pozitivna levo od manjše in desno od
   večje ničle. Drugi neenačbi ustrezajo števila $x \in (-\infty, 1) \cup (3, \infty)$.

   Obema neenačbama ustrezajo števila, ki so v obeh množicah. Število $3$ ustreza le prvi neenačbi. Rešitev sistema je
   $x \in [-2, 1)$.

2. Predpisa izenačimo:

   $$
   x^2 + 1 = kx
   $$

   Dobimo kvadratno enačbo $x^2 - kx + 1 = 0$. Njena diskriminanta je

   $$
   D = k^2 - 4 = (k - 2)(k + 2)
   $$

   - Premica je mimobežnica, ko je $D < 0$. Parabola $y = k^2 - 4$ je odprta navzgor in ima ničli $-2$ in $2$, zato je
     $D < 0$ za $k \in (-2, 2)$.
   - Premica je tangenta, ko je $D = 0$, torej za $k = -2$ in $k = 2$.
   - Premica je sekanta, ko je $D > 0$, torej za $k \in (-\infty, -2) \cup (2, \infty)$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-geogebra-drsniki

Odpri GeoGebro (na primer na spletni strani geogebra.org/graphing). V vnosno vrstico zapiši zaporedoma $a = 1$, $p = 0$
in $q = 0$, da dobiš tri drsnike, nato pa še funkcijo $f(x) = a(x - p)^2 + q$.

1. Spreminjaj drsnik $a$. Kako predznak in velikost vodilnega koeficienta $a$ vplivata na obliko parabole? Kaj se zgodi
   pri $a = 0$?
2. Spreminjaj drsnika $p$ in $q$. Kako se premika parabola? Zapiši koordinati njenega temena.
3. Z drsniki poišči parabolo s temenom $T(2, -3)$, ki poteka skozi točko $A(0, 5)$. Zapiši njen predpis v temenski
   obliki in ga preveri z računom.
4. Razišči, pri katerih predznakih števil $a$ in $q$ ima funkcija ničle. Ugotovitev utemelji z računom.
:::

:::{solution} kvadratna-funkcija-index-geogebra-drsniki
:class: dropdown

1. Pri $a > 0$ je parabola odprta navzgor, pri $a < 0$ pa navzdol. Večja kot je absolutna vrednost $a$, ožja je
   parabola, manjša kot je, širša je parabola. Pri $a = 0$ je $f(x) = q$, graf je vodoravna premica in funkcija ni
   kvadratna.

2. Ko povečamo $p$, se parabola premakne v desno, ko ga zmanjšamo, v levo. Ko povečamo $q$, se parabola premakne
   navzgor, ko ga zmanjšamo, navzdol. Oblika parabole se pri tem ne spremeni. Teme je točka $T(p, q)$, saj je izraz
   $a(x - p)^2$ enak $0$ pri $x = p$.

3. Teme je $T(2, -3)$, zato nastavimo $p = 2$ in $q = -3$. Nato spreminjamo $a$, dokler parabola ne poteka skozi
   točko $A$, kar se zgodi pri $a = 2$. Preverimo z računom: iz $f(0) = 5$ dobimo

   $$
   a(0 - 2)^2 - 3 = 5
   $$

   torej $4a = 8$ in $a = 2$. Predpis je $f(x) = 2(x - 2)^2 - 3$.

4. Opazimo, da ima funkcija ničle, ko imata $a$ in $q$ različna predznaka ali ko je $q = 0$. Ko imata $a$ in $q$ enak
   predznak, parabola ne seka osi $x$.

   Ničle so rešitve enačbe $a(x - p)^2 + q = 0$ oziroma

   $$
   (x - p)^2 = -\frac{q}{a}
   $$

   Leva stran je nenegativna, zato ima enačba realne rešitve natanko tedaj, ko je $-\frac{q}{a} \geq 0$. To velja, ko
   je $q = 0$ ali ko imata $a$ in $q$ različna predznaka.
:::

:::{exercise}
:label: kvadratna-funkcija-index-vieta-utemeljitev

1. Kvadratna enačba $ax^2 + bx + c = 0$ ima realni rešitvi $x_1$ in $x_2$. S formulo za rešitve kvadratne enačbe
   pokaži, da veljata Vietovi formuli $x_1 + x_2 = -\frac{b}{a}$ in $x_1 x_2 = \frac{c}{a}$.
2. Zapiši kvadratno enačbo z vodilnim koeficientom $2$, ki ima rešitvi $\frac{1}{2}$ in $-3$.
3. Rešitvi enačbe $x^2 - (m + 3)x + 2m + 2 = 0$ sta $x_1$ in $x_2$. Za katera realna števila $m$ velja
   $x_1^2 + x_2^2 = 8$?
:::

:::{solution} kvadratna-funkcija-index-vieta-utemeljitev
:class: dropdown

1. Rešitvi sta

   $$
   x_1 = \frac{-b + \sqrt{D}}{2a}, \qquad x_2 = \frac{-b - \sqrt{D}}{2a}
   $$

   kjer je $D = b^2 - 4ac$. Pri vsoti se korena odštejeta:

   $$
   x_1 + x_2 = \frac{-b + \sqrt{D} - b - \sqrt{D}}{2a} = \frac{-2b}{2a} = -\frac{b}{a}
   $$

   Pri produktu v števcu uporabimo razliko kvadratov:

   $$
   x_1 x_2 = \frac{(-b + \sqrt{D})(-b - \sqrt{D})}{4a^2} = \frac{b^2 - D}{4a^2} = \frac{b^2 - b^2 + 4ac}{4a^2}
   = \frac{c}{a}
   $$

   S tem smo pokazali obe Vietovi formuli.

2. Iščemo enačbo $2x^2 + bx + c = 0$. Po Vietovih formulah je

   $$
   x_1 + x_2 = \frac{1}{2} - 3 = -\frac{5}{2} = -\frac{b}{2}, \qquad x_1 x_2 = \frac{1}{2} \cdot (-3) = -\frac{3}{2}
   = \frac{c}{2}
   $$

   Dobimo $b = 5$ in $c = -3$. Iskana enačba je $2x^2 + 5x - 3 = 0$. Preverimo: $2x^2 + 5x - 3 = (2x - 1)(x + 3)$.

3. Po Vietovih formulah je $x_1 + x_2 = m + 3$ in $x_1 x_2 = 2m + 2$. Vsoto kvadratov izrazimo z vsoto in produktom:

   $$
   x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (m + 3)^2 - 2(2m + 2) = m^2 + 2m + 5
   $$

   Iz pogoja $m^2 + 2m + 5 = 8$ dobimo

   $$
   m^2 + 2m - 3 = (m + 3)(m - 1) = 0
   $$

   torej $m = -3$ ali $m = 1$. Preverimo še, da sta rešitvi enačbe realni. Diskriminanta je

   $$
   D = (m + 3)^2 - 4(2m + 2) = m^2 - 2m + 1 = (m - 1)^2 \geq 0
   $$

   zato sta rešitvi realni pri vsakem $m$. Pri $m = -3$ je enačba $x^2 - 4 = 0$ z rešitvama $\pm 2$, pri $m = 1$ pa
   $x^2 - 4x + 4 = 0$ z dvojno rešitvijo $2$. V obeh primerih je $x_1^2 + x_2^2 = 4 + 4 = 8$.

   Pogoj velja za $m = -3$ in $m = 1$.
:::

:::{exercise}
:label: kvadratna-funkcija-index-zlati-rez

Daljico dolžine $1$ razdelimo na daljši del dolžine $x$ in krajši del dolžine $1 - x$ tako, da je razmerje med
celotno daljico in daljšim delom enako razmerju med daljšim in krajšim delom. Pravimo, da smo daljico razdelili v
zlatem rezu.

1. Pokaži, da $x$ ustreza enačbi $x^2 + x - 1 = 0$, in izračunaj $x$. Rezultat zaokroži na tri decimalke.
2. Število $\varphi = \frac{1}{x}$ imenujemo število zlatega reza. Pokaži, da je $\varphi = \frac{1 + \sqrt{5}}{2}$ in
   da velja $\varphi^2 = \varphi + 1$.
3. S pomočjo enakosti $\varphi^2 = \varphi + 1$ pokaži, da je $\frac{1}{\varphi} = \varphi - 1$ in
   $\varphi^3 = 2\varphi + 1$.
4. Pravokotnik je zlati, če je razmerje med daljšo in krajšo stranico enako $\varphi$. Kako dolga je krajša stranica
   zlatega pravokotnika z daljšo stranico $20\,\mathrm{cm}$? Ali je list papirja formata A4 z merama
   $29{,}7\,\mathrm{cm}$ in $21\,\mathrm{cm}$ zlati pravokotnik?
:::

:::{solution} kvadratna-funkcija-index-zlati-rez
:class: dropdown

1. Razmerji zapišemo z enačbo

   $$
   \frac{1}{x} = \frac{x}{1 - x}
   $$

   Ker sta $x$ in $1 - x$ pozitivna, enačbo pomnožimo z $x(1 - x)$ in dobimo $1 - x = x^2$ oziroma
   $x^2 + x - 1 = 0$. Diskriminanta je $D = 1 + 4 = 5$, zato je

   $$
   x_{1,2} = \frac{-1 \pm \sqrt{5}}{2}
   $$

   Dolžina je pozitivna, zato je $x = \frac{\sqrt{5} - 1}{2} \approx 0{,}618$. Daljši del meri približno $0{,}618$
   celotne daljice.

2. Izračunamo

   $$
   \varphi = \frac{1}{x} = \frac{2}{\sqrt{5} - 1} = \frac{2(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)}
   = \frac{2(\sqrt{5} + 1)}{4} = \frac{1 + \sqrt{5}}{2}
   $$

   Nato preverimo enakost:

   $$
   \varphi^2 = \frac{1 + 2\sqrt{5} + 5}{4} = \frac{6 + 2\sqrt{5}}{4} = \frac{3 + \sqrt{5}}{2}
   = \frac{1 + \sqrt{5}}{2} + 1 = \varphi + 1
   $$

   Število $\varphi \approx 1{,}618$ je torej pozitivna rešitev kvadratne enačbe $\varphi^2 - \varphi - 1 = 0$.

3. Enakost $\varphi^2 = \varphi + 1$ delimo z $\varphi$ in dobimo $\varphi = 1 + \frac{1}{\varphi}$, torej
   $\frac{1}{\varphi} = \varphi - 1$. Če enakost pomnožimo z $\varphi$, dobimo

   $$
   \varphi^3 = \varphi^2 + \varphi = (\varphi + 1) + \varphi = 2\varphi + 1
   $$

4. Krajša stranica je $\frac{20}{\varphi} = 20(\varphi - 1) \approx 20 \cdot 0{,}618 \approx 12{,}4$. Krajša stranica
   zlatega pravokotnika meri približno $12{,}4\,\mathrm{cm}$.

   Pri listu A4 je razmerje stranic $29{,}7 : 21 \approx 1{,}414$, kar je precej manj od $\varphi \approx 1{,}618$.
   List A4 ni zlati pravokotnik.
:::

:::{exercise}
:label: kvadratna-funkcija-index-kemijsko-ravnotezje

Snov $\mathrm{A}$ razpada na snovi $\mathrm{B}$ in $\mathrm{C}$ po reakciji
$\mathrm{A} \rightleftharpoons \mathrm{B} + \mathrm{C}$. Ko se vzpostavi ravnotežje, velja zakon o vplivu
koncentracij

$$
K = \frac{[\mathrm{B}] \cdot [\mathrm{C}]}{[\mathrm{A}]}
$$

kjer so $[\mathrm{A}]$, $[\mathrm{B}]$ in $[\mathrm{C}]$ ravnotežne koncentracije snovi v $\mathrm{mol/L}$. Pri
danih pogojih je $K = 0{,}20\,\mathrm{mol/L}$. V posodi je na začetku le snov $\mathrm{A}$ s koncentracijo
$0{,}40\,\mathrm{mol/L}$. Do ravnotežja razpade $x\,\mathrm{mol/L}$ snovi $\mathrm{A}$.

1. Izrazi ravnotežne koncentracije vseh treh snovi z $x$ in zapiši enačbo, ki ji ustreza $x$.
2. Izračunaj ravnotežne koncentracije. Pojasni, zakaj ena od rešitev enačbe ni smiselna.
3. Kolikšen delež snovi $\mathrm{A}$ razpade? Kolikšen delež razpade, če je začetna koncentracija snovi $\mathrm{A}$
   enaka $1{,}20\,\mathrm{mol/L}$?
:::

:::{solution} kvadratna-funkcija-index-kemijsko-ravnotezje
:class: dropdown

1. Ko razpade $x\,\mathrm{mol/L}$ snovi $\mathrm{A}$, nastane po $x\,\mathrm{mol/L}$ snovi $\mathrm{B}$ in
   $\mathrm{C}$. Ravnotežne koncentracije so

   $$
   [\mathrm{A}] = 0{,}40 - x, \qquad [\mathrm{B}] = x, \qquad [\mathrm{C}] = x
   $$

   Vstavimo jih v zakon o vplivu koncentracij:

   $$
   0{,}20 = \frac{x^2}{0{,}40 - x}
   $$

   Enačbo pomnožimo z $0{,}40 - x$ in preuredimo v kvadratno enačbo

   $$
   x^2 + 0{,}20x - 0{,}08 = 0
   $$

2. Diskriminanta je $D = 0{,}04 + 0{,}32 = 0{,}36$, zato je

   $$
   x_{1,2} = \frac{-0{,}20 \pm 0{,}60}{2}
   $$

   Rešitvi sta $x_1 = 0{,}20$ in $x_2 = -0{,}40$. Druga rešitev ni smiselna, ker bi bila koncentracija snovi
   $\mathrm{B}$ negativna. Velja torej $x = 0{,}20$, zato so ravnotežne koncentracije

   $$
   [\mathrm{A}] = 0{,}20\,\mathrm{mol/L}, \qquad [\mathrm{B}] = [\mathrm{C}] = 0{,}20\,\mathrm{mol/L}
   $$

   Preverimo: $\frac{0{,}20 \cdot 0{,}20}{0{,}20} = 0{,}20 = K$.

3. Razpade $0{,}20$ od $0{,}40\,\mathrm{mol/L}$, torej polovica snovi $\mathrm{A}$.

   Pri začetni koncentraciji $1{,}20\,\mathrm{mol/L}$ dobimo enačbo

   $$
   0{,}20 = \frac{x^2}{1{,}20 - x}
   $$

   ki jo preuredimo v $x^2 + 0{,}20x - 0{,}24 = 0$. Diskriminanta je $D = 0{,}04 + 0{,}96 = 1$, zato je
   $x_{1,2} = \frac{-0{,}20 \pm 1}{2}$. Smiselna je le pozitivna rešitev $x = 0{,}40$.

   Razpade $0{,}40$ od $1{,}20\,\mathrm{mol/L}$, torej tretjina snovi $\mathrm{A}$. Pri večji začetni koncentraciji
   razpade manjši delež snovi.
:::

:::{exercise}
:label: kvadratna-funkcija-index-dobicek

Majhna delavnica izdeluje lesene ptičje hišice. Če na teden izdela in proda $x$ hišic, so tedenski prihodki enaki
$P(x) = 40x - 0{,}5x^2$, tedenski stroški pa $S(x) = 250 + 10x$, oboje v evrih. Prihodki ne rastejo enakomerno, ker
mora delavnica pri večji količini hišice prodajati ceneje.

1. Zapiši predpis funkcije $D$, ki pove tedenski dobiček delavnice.
2. Koliko hišic naj delavnica proda na teden, da bo dobiček največji? Kolikšen je takrat dobiček in po kakšni ceni
   proda eno hišico?
3. Pri koliko prodanih hišicah na teden delavnica posluje z dobičkom?
4. Pri kateri količini so tedenski prihodki največji? Ali je takrat največji tudi dobiček?
:::

:::{solution} kvadratna-funkcija-index-dobicek
:class: dropdown

1. Dobiček je razlika med prihodki in stroški:

   $$
   D(x) = P(x) - S(x) = 40x - 0{,}5x^2 - 250 - 10x = -0{,}5x^2 + 30x - 250
   $$

2. Vodilni koeficient je negativen, zato je dobiček največji v temenu:

   $$
   p = -\frac{30}{2 \cdot (-0{,}5)} = 30, \qquad q = D(30) = -450 + 900 - 250 = 200
   $$

   Prihodki so takrat $P(30) = 1\,200 - 450 = 750$ €, zato je cena ene hišice $750 : 30 = 25$ €.

   Delavnica naj proda $30$ hišic na teden. Dobiček je takrat $200$ €, hišico pa proda po $25$ €.

3. Delavnica posluje z dobičkom, ko je $D(x) > 0$. Rešimo kvadratno neenačbo

   $$
   -0{,}5x^2 + 30x - 250 > 0
   $$

   Pomnožimo jo z $-2$ in pri tem obrnemo neenačaj:

   $$
   x^2 - 60x + 500 = (x - 10)(x - 50) < 0
   $$

   Parabola $y = x^2 - 60x + 500$ je odprta navzgor in ima ničli $10$ in $50$, zato je negativna med ničlama.

   Delavnica posluje z dobičkom, če proda več kot $10$ in manj kot $50$ hišic na teden. Pri $10$ ali $50$ hišicah
   so prihodki enaki stroškom.

4. Prihodki so kvadratna funkcija z negativnim vodilnim koeficientom, zato so največji v temenu:

   $$
   p = -\frac{40}{2 \cdot (-0{,}5)} = 40
   $$

   Prihodki so največji pri $40$ hišicah na teden in znašajo $P(40) = 1\,600 - 800 = 800$ €. Dobiček je takrat
   $D(40) = -800 + 1\,200 - 250 = 150$ €, kar je manj od največjega dobička $200$ €.

   Največji prihodki ne pomenijo največjega dobička, ker z vsako dodatno hišico rastejo tudi stroški.
:::
