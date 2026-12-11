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

:::{exercise}
:label: kvadratna-funkcija-index-preglednica

V preglednici so vrednosti funkcij $f$, $g$ in $h$ pri nekaterih vrednostih $x$.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $3$ | $5$ | $7$ | $9$ | $11$ |
| $g(x)$ | $3$ | $2$ | $3$ | $6$ | $11$ |
| $h(x)$ | $0$ | $1$ | $8$ | $27$ | $64$ |

1. Ugotovi, katera od funkcij je lahko kvadratna, in zapiši njen predpis v splošni in temenski obliki. Utemelji,
   zakaj drugi dve funkciji ne moreta biti kvadratni.
2. Nariši graf kvadratne funkcije iz prve točke in z grafa odčitaj njeno zalogo vrednosti.
3. Izračunaj diskriminanto te funkcije in pojasni, kaj pove o grafu. Poišči kompleksni ničli funkcije.
:::

:::{solution} kvadratna-funkcija-index-preglednica
:class: dropdown

1. Predpostavimo, da je funkcija kvadratna, torej oblike $ax^2 + bx + c$. Iz vrednosti pri $x = 0$, $x = 1$ in
   $x = 2$ določimo koeficiente, z vrednostma pri $x = 3$ in $x = 4$ pa preverimo, ali predpis velja.

   Za funkcijo $f$ je $f(0) = c = 3$. Iz $f(1) = 5$ in $f(2) = 7$ dobimo enačbi $a + b = 2$ in $4a + 2b = 4$ oziroma
   $2a + b = 2$. Ko prvo enačbo odštejemo od druge, dobimo $a = 0$. Funkcija $f(x) = 2x + 3$ je linearna, ne
   kvadratna: njene vrednosti se enakomerno povečujejo za $2$.

   Za funkcijo $g$ je $g(0) = c = 3$. Iz $g(1) = 2$ in $g(2) = 3$ dobimo $a + b = -1$ in $4a + 2b = 0$ oziroma
   $2a + b = 0$. Ko odštejemo, dobimo $a = 1$ in nato $b = -2$. Predpis je

   $$
   g(x) = x^2 - 2x + 3
   $$

   Preverimo še preostali vrednosti: $g(3) = 9 - 6 + 3 = 6$ in $g(4) = 16 - 8 + 3 = 11$. Obe se ujemata s
   preglednico, zato je $g$ lahko kvadratna funkcija.

   Za funkcijo $h$ je $h(0) = c = 0$. Iz $h(1) = 1$ in $h(2) = 8$ dobimo $a + b = 1$ in $4a + 2b = 8$ oziroma
   $2a + b = 4$, torej $a = 3$ in $b = -2$. Tak predpis bi dal $h(3) = 27 - 6 = 21$, v preglednici pa je $27$.
   Funkcija $h$ ni kvadratna. Vrednosti so kubi števil, gre za potenčno funkcijo $h(x) = x^3$.

   Temensko obliko funkcije $g$ dobimo z dopolnjevanjem do popolnega kvadrata:

   $$
   g(x) = x^2 - 2x + 1 + 2 = (x - 1)^2 + 2
   $$

2. Vodilni koeficient je $a = 1 > 0$, zato je parabola odprta navzgor. Teme je $T(1, 2)$, simetrijska os je premica
   $x = 1$. Graf seka ordinatno os v točki $(0, 3)$, zaradi simetrije pa poteka tudi skozi točko $(2, 3)$. Narišemo
   še točki $(3, 6)$ in $(-1, 6)$ ter jih povežemo s parabolo.

   Najmanjša vrednost funkcije je v temenu, zato je zaloga vrednosti $[2, \infty)$.

3. Diskriminanta je

   $$
   D = b^2 - 4ac = (-2)^2 - 4 \cdot 1 \cdot 3 = 4 - 12 = -8
   $$

   Ker je $D < 0$, funkcija nima realnih ničel in graf ne seka abscisne osi. To se ujema z grafom: parabola je odprta
   navzgor, teme pa leži nad abscisno osjo.

   Kompleksni ničli dobimo z obrazcem za rešitve kvadratne enačbe, pri čemer je $\sqrt{-8} = 2\sqrt{2}\,i$:

   $$
   x_{1,2} = \frac{2 \pm 2\sqrt{2}\,i}{2} = 1 \pm \sqrt{2}\,i
   $$
:::

:::{exercise}
:label: kvadratna-funkcija-index-met-zoge

Žan stoji na odru in vrže žogo navpično navzgor. Žoga leti mimo roba odra, zato je Žan ne ujame in pade na tla
dvorane. Višina žoge nad tlemi dvorane v metrih je $t$ sekund po metu približno

$$
h(t) = -5t^2 + 9t + 2
$$

1. Na kateri višini je žoga v trenutku meta?
2. Kdaj je žoga najvišje in kako visoko je takrat?
3. Kdaj pade žoga na tla?
4. Koliko časa je žoga višje od $6\,\mathrm{m}$?
5. Za katere čase $t$ ima model smisel? Česa model ne upošteva?
:::

:::{solution} kvadratna-funkcija-index-met-zoge
:class: dropdown

1. V trenutku meta je $t = 0$, zato je $h(0) = 2$. Žoga je na višini $2\,\mathrm{m}$.

2. Graf funkcije $h$ je parabola, odprta navzdol, ker je vodilni koeficient negativen. Največjo vrednost ima funkcija
   v temenu:

   $$
   p = -\frac{b}{2a} = -\frac{9}{2 \cdot (-5)} = 0{,}9
   $$

   $$
   q = h(0{,}9) = -5 \cdot 0{,}81 + 9 \cdot 0{,}9 + 2 = -4{,}05 + 8{,}1 + 2 = 6{,}05
   $$

   Žoga je najvišje po $0{,}9\,\mathrm{s}$, takrat je na višini $6{,}05\,\mathrm{m}$.

3. Žoga je na tleh, ko je $h(t) = 0$:

   $$
   -5t^2 + 9t + 2 = 0
   $$

   Enačbo pomnožimo z $-1$ in dobimo $5t^2 - 9t - 2 = 0$. Diskriminanta je $D = 81 + 40 = 121$, zato je

   $$
   t_{1,2} = \frac{9 \pm 11}{10}
   $$

   Dobimo $t_1 = 2$ in $t_2 = -0{,}2$. Negativni čas pomeni trenutek pred metom, zato ga zavržemo.

   Žoga pade na tla po $2\,\mathrm{s}$.

4. Rešimo neenačbo $h(t) > 6$:

   $$
   -5t^2 + 9t + 2 > 6
   $$

   Preuredimo jo v $-5t^2 + 9t - 4 > 0$ in pomnožimo z $-1$, pri čemer se znak neenakosti obrne:

   $$
   5t^2 - 9t + 4 < 0
   $$

   Ničli leve strani sta $t = \frac{9 \pm 1}{10}$, torej $0{,}8$ in $1$. Parabola $y = 5t^2 - 9t + 4$ je odprta
   navzgor, zato so vrednosti negativne med ničlama. Rešitev neenačbe je interval $(0{,}8; 1)$, ki je dolg
   $0{,}2\,\mathrm{s}$.

   Žoga je višje od $6\,\mathrm{m}$ dve desetinki sekunde.

5. Model opisuje let žoge od meta do padca na tla, zato ima smisel za $t \in [0, 2]$. Pred metom žogo drži Žan, po
   padcu pa se žoga odbije ali obleži.

   Model je enak enačbi enakomerno pospešenega gibanja iz fizike, $h(t) = h_0 + v_0 t - \frac{g}{2} t^2$, kjer smo
   vzeli $g \approx 10\,\mathrm{m/s^2}$. Iz njega razberemo začetno hitrost $v_0 = 9\,\mathrm{m/s}$. Model ne
   upošteva zračnega upora, zato so izračunani časi in višine le približni.
:::

:::{exercise}
:label: kvadratna-funkcija-index-tangenta-parameter

Dana je funkcija $f(x) = x^2 - 4x + 5$ in premice z enačbo $y = kx + 1$, kjer je $k \in \mathbb{R}$.

1. Izračunaj presečišči parabole s premico pri $k = 1$.
2. Za katere vrednosti $k$ je premica sekanta, tangenta oziroma mimobežnica parabole? Izračunaj dotikališči.
3. V programu za risanje grafov (npr. GeoGebra) nariši parabolo in premico, pri kateri vrednost $k$ spreminjaš z
   drsnikom. Preveri rezultat iz druge točke.
:::

:::{solution} kvadratna-funkcija-index-tangenta-parameter
:class: dropdown

1. Pri $k = 1$ izenačimo predpisa:

   $$
   x^2 - 4x + 5 = x + 1
   $$

   Dobimo $x^2 - 5x + 4 = 0$ oziroma $(x - 1)(x - 4) = 0$, torej $x_1 = 1$ in $x_2 = 4$. Pripadajoči ordinati sta
   $y_1 = 1 + 1 = 2$ in $y_2 = 4 + 1 = 5$. Presečišči sta $(1, 2)$ in $(4, 5)$.

2. V splošnem izenačimo predpisa in preuredimo:

   $$
   x^2 - 4x + 5 = kx + 1
   $$

   $$
   x^2 - (4 + k)x + 4 = 0
   $$

   Število presečišč je enako številu realnih rešitev te enačbe, to pa je odvisno od diskriminante:

   $$
   D = (4 + k)^2 - 4 \cdot 1 \cdot 4 = k^2 + 8k = k(k + 8)
   $$

   Premica je tangenta, ko je $D = 0$, torej pri $k = 0$ ali $k = -8$.

   - Pri $k = 0$ dobimo enačbo $x^2 - 4x + 4 = 0$ oziroma $(x - 2)^2 = 0$, zato je $x = 2$ in $y = 1$. Dotikališče je
     $(2, 1)$, kar je teme parabole.
   - Pri $k = -8$ dobimo enačbo $x^2 + 4x + 4 = 0$ oziroma $(x + 2)^2 = 0$, zato je $x = -2$ in
     $y = -8 \cdot (-2) + 1 = 17$. Dotikališče je $(-2, 17)$.

   Premica je sekanta, ko je $D > 0$. Graf funkcije $D(k) = k(k + 8)$ je parabola, odprta navzgor, z ničlama $-8$ in
   $0$, zato je $D > 0$ za $k < -8$ ali $k > 0$. Premica je mimobežnica, ko je $D < 0$, torej za $-8 < k < 0$.

   Premica je sekanta za $k \in (-\infty, -8) \cup (0, \infty)$, tangenta za $k = 0$ ali $k = -8$ in mimobežnica za
   $k \in (-8, 0)$.

3. Vse premice $y = kx + 1$ potekajo skozi točko $(0, 1)$, ki leži pod parabolo, saj je $f(0) = 5$. Ko z drsnikom
   vrtimo premico okoli te točke, se presečišči pri $k = 0$ in pri $k = -8$ združita v dotikališče, med tema
   vrednostma pa premica parabole ne seka.
:::

:::{exercise}
:label: kvadratna-funkcija-index-dobicek-koncert

Dijaška skupnost organizira šolski koncert. Najem dvorane in ozvočenja stane 900 €. Lani so vstopnice prodajali po
8 € in prišlo je $300$ obiskovalcev. Ocenijo, da bo vsak evro podražitve pomenil $20$ obiskovalcev manj, vsak evro
pocenitve pa $20$ obiskovalcev več.

1. Zapiši število obiskovalcev, prihodke in dobiček kot funkcije cene vstopnice $x$ v evrih.
2. Pri kateri ceni vstopnice bo dobiček največji? Koliko obiskovalcev pride takrat in kolikšen je dobiček?
3. Pri katerih cenah bo dobiček vsaj 1500 €?
4. Za katere cene ima model smisel? Ali lahko pričakujemo, da dobro napove obisk pri zelo nizki ali zelo visoki ceni?
:::

:::{solution} kvadratna-funkcija-index-dobicek-koncert
:class: dropdown

1. Cena se v primerjavi z lansko spremeni za $x - 8$ evrov, zato se število obiskovalcev spremeni za $-20(x - 8)$:

   $$
   n(x) = 300 - 20(x - 8) = 460 - 20x
   $$

   Prihodki so cena vstopnice, pomnožena s številom obiskovalcev, dobiček pa so prihodki, zmanjšani za stroške:

   $$
   p(x) = x(460 - 20x) = -20x^2 + 460x
   $$

   $$
   d(x) = -20x^2 + 460x - 900
   $$

2. Graf funkcije $d$ je parabola, odprta navzdol, zato je dobiček največji v temenu:

   $$
   x = -\frac{460}{2 \cdot (-20)} = 11{,}5
   $$

   $$
   d(11{,}5) = -20 \cdot 132{,}25 + 460 \cdot 11{,}5 - 900 = -2645 + 5290 - 900 = 1745
   $$

   Število obiskovalcev je $n(11{,}5) = 460 - 230 = 230$.

   Dobiček bo največji pri ceni 11,50 €. Takrat pride $230$ obiskovalcev, dobiček pa je 1745 €.

3. Rešimo neenačbo $d(x) \geq 1500$:

   $$
   -20x^2 + 460x - 900 \geq 1500
   $$

   Preuredimo jo in delimo z $-20$, pri čemer se znak neenakosti obrne:

   $$
   x^2 - 23x + 120 \leq 0
   $$

   Diskriminanta je $D = 529 - 480 = 49$, ničli leve strani sta $x = \frac{23 \pm 7}{2}$, torej $8$ in $15$. Parabola
   $y = x^2 - 23x + 120$ je odprta navzgor, zato je leva stran nepozitivna med ničlama, torej za $x \in [8, 15]$.

   Dobiček bo vsaj 1500 €, če bo vstopnica stala med 8 € in 15 €.

4. Cena mora biti pozitivna, število obiskovalcev pa ne sme biti negativno: iz $460 - 20x \geq 0$ dobimo $x \leq 23$.
   Model ima smisel za $0 < x \leq 23$.

   Model temelji na podatkih le za eno ceno in na oceni, da se obisk spreminja enakomerno. Zato je zanesljiv le pri
   cenah blizu 8 €. Pri zelo nizki ceni bi model napovedal več obiskovalcev, kot jih sprejme dvorana, pri zelo visoki
   ceni pa je težko oceniti, koliko ljudi bi še prišlo.
:::

:::{exercise}
:label: kvadratna-funkcija-index-fontana

Curek vodnjaka brizga iz šobe na tleh in pade na tla $2{,}4\,\mathrm{m}$ od šobe. Najvišja točka curka je
$1{,}8\,\mathrm{m}$ nad tlemi. Curek opišemo z grafom kvadratne funkcije $f$ v koordinatnem sistemu, v katerem je šoba
v izhodišču, abscisna os leži na tleh v smeri curka, enota pa je en meter.

1. Zapiši predpis funkcije $f$ v razcepni (ničelni), temenski in splošni obliki.
2. Na kateri razdalji od šobe je curek visok $1\,\mathrm{m}$?
3. Druga šoba je $3{,}2\,\mathrm{m}$ od prve in brizga proti njej enako oblikovan curek. Zapiši predpis funkcije $g$,
   ki opisuje drugi curek, in izračunaj, kje in na kateri višini se curka križata.
:::

:::{solution} kvadratna-funkcija-index-fontana
:class: dropdown

1. Curek se začne v točki $(0, 0)$ in pade na tla v točki $(2{,}4; 0)$, zato sta ničli funkcije $0$ in $2{,}4$:

   $$
   f(x) = ax(x - 2{,}4)
   $$

   Teme leži na simetrijski osi, ki je na sredini med ničlama, torej pri $x = 1{,}2$. Teme je $T(1{,}2; 1{,}8)$.
   Vodilni koeficient določimo iz pogoja $f(1{,}2) = 1{,}8$:

   $$
   a \cdot 1{,}2 \cdot (1{,}2 - 2{,}4) = 1{,}8
   $$

   Dobimo $-1{,}44a = 1{,}8$ in $a = -1{,}25$. Predpisi v vseh treh oblikah so:

   $$
   f(x) = -1{,}25x(x - 2{,}4)
   $$

   $$
   f(x) = -1{,}25(x - 1{,}2)^2 + 1{,}8
   $$

   $$
   f(x) = -1{,}25x^2 + 3x
   $$

2. Rešimo enačbo $f(x) = 1$:

   $$
   -1{,}25x^2 + 3x = 1
   $$

   Enačbo pomnožimo z $-4$ in preuredimo:

   $$
   5x^2 - 12x + 4 = 0
   $$

   Diskriminanta je $D = 144 - 80 = 64$, zato je $x_{1,2} = \frac{12 \pm 8}{10}$, torej $x_1 = 2$ in $x_2 = 0{,}4$.

   Curek je visok $1\,\mathrm{m}$ na razdalji $0{,}4\,\mathrm{m}$ in $2\,\mathrm{m}$ od šobe.

3. Druga šoba je v točki $(3{,}2; 0)$. Njen curek je enako oblikovan, zato pade na tla $2{,}4\,\mathrm{m}$ od nje,
   v točki $(0{,}8; 0)$, in ima enak vodilni koeficient:

   $$
   g(x) = -1{,}25(x - 0{,}8)(x - 3{,}2) = -1{,}25x^2 + 5x - 3{,}2
   $$

   Curka se križata, ko je $f(x) = g(x)$:

   $$
   -1{,}25x^2 + 3x = -1{,}25x^2 + 5x - 3{,}2
   $$

   Kvadratna člena se odštejeta, ker imata paraboli enak vodilni koeficient. Ostane $2x = 3{,}2$, torej $x = 1{,}6$.
   Višina je $f(1{,}6) = -1{,}25 \cdot 2{,}56 + 3 \cdot 1{,}6 = -3{,}2 + 4{,}8 = 1{,}6$. Ker imata paraboli le eno
   skupno točko, se curka križata le enkrat, in to na sredini med šobama.

   Curka se križata $1{,}6\,\mathrm{m}$ od prve šobe na višini $1{,}6\,\mathrm{m}$.
:::
