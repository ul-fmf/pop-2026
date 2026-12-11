# Koordinatni sistem

:::{exercise}
:label: koordinatni-sistem-index-kvadranti

Nariši pravokotni koordinatni sistem in vanj vriši točke $A(2, 3)$, $B(-3, 1)$, $C(-2, -4)$, $D(4, -2)$, $E(0, -3)$ in
$F(5, 0)$. Za vsako točko zapiši, v katerem kvadrantu leži. Če točka ne leži v nobenem kvadrantu, zapiši, na kateri
koordinatni osi leži.
:::

::::{solution} koordinatni-sistem-index-kvadranti
:class: dropdown

:::{image} slike/kvadranti.svg
:alt: Pravokotni koordinatni sistem s točkami A(2, 3), B(-3, 1), C(-2, -4), D(4, -2), E(0, -3) in F(5, 0) ter oznakami kvadrantov I, II, III in IV.
:width: 400px
:align: center
:::

Točka $A$ leži v I. kvadrantu, točka $B$ v II. kvadrantu, točka $C$ v III. kvadrantu in točka $D$ v IV. kvadrantu.
Točka $E$ leži na osi $y$, točka $F$ pa na osi $x$.
::::

:::{exercise}
:label: koordinatni-sistem-index-mnozice-tock

V pravokotnem koordinatnem sistemu nariši množico vseh točk $T(x, y)$, za katere velja:

1. $x = 3$,
2. $y < -1$,
3. $-2 \le x \le 1$,
4. $x \ge 0$ in $y \ge 0$.
:::

::::{solution} koordinatni-sistem-index-mnozice-tock
:class: dropdown

1. Pogoj izpolnjujejo vse točke s prvo koordinato $3$, druga koordinata je lahko poljubna. Množica je navpična
   premica, ki seka os $x$ v točki $(3, 0)$.

   :::{image} slike/mnozice-premica.svg
   :alt: Navpična premica x = 3.
   :width: 250px
   :align: center
   :::

2. Pogoj izpolnjujejo vse točke z drugo koordinato, manjšo od $-1$, prva koordinata je lahko poljubna. Množica je
   polravnina pod vodoravno premico $y = -1$. Neenačba je stroga, zato točke na premici $y = -1$ ne spadajo v
   množico. Premico zato narišemo črtkano.

   :::{image} slike/mnozice-polravnina.svg
   :alt: Polravnina pod črtkano premico y = -1.
   :width: 250px
   :align: center
   :::

3. Pogoj izpolnjujejo vse točke, katerih prva koordinata je med $-2$ in $1$, vključno z obema mejama. Množica je
   navpični pas med premicama $x = -2$ in $x = 1$. Obe premici spadata v množico, zato ju narišemo s polno črto.

   :::{image} slike/mnozice-pas.svg
   :alt: Navpični pas med premicama x = -2 in x = 1, robni premici sta narisani s polno črto.
   :width: 250px
   :align: center
   :::

4. Pogoja morata veljati hkrati. Pogoj $x \ge 0$ določa polravnino desno od osi $y$, pogoj $y \ge 0$ pa polravnino
   nad osjo $x$. Množica je presek obeh polravnin: I. kvadrant skupaj z robom. Rob sestavljata poltraka osi $x$ in
   osi $y$, ki se začneta v izhodišču in kažeta v pozitivni smeri.

   :::{image} slike/mnozice-kvadrant.svg
   :alt: Prvi kvadrant skupaj s pozitivnima poltrakoma obeh osi.
   :width: 250px
   :align: center
   :::
::::

:::{exercise}
:label: koordinatni-sistem-index-vezniki

V pravokotnem koordinatnem sistemu nariši množico vseh točk $T(x, y)$, za katere velja:

1. $(1 \le x < 3) \land (-1 < y \le 2)$,
2. $(x = -1) \lor (y > 2)$,
3. $(x < -2) \land (x > 1)$,
4. $x \cdot y < 0$.
:::

::::{solution} koordinatni-sistem-index-vezniki
:class: dropdown

1. Množica je presek dveh pasov, torej pravokotnik. Stranici na premicah $x = 1$ in $y = 2$ spadata v množico, stranici
   na premicah $x = 3$ in $y = -1$ pa ne. Puščici kažeta, da oglišči $(1, -1)$ in $(3, 2)$ ne spadata v množico.

   :::{image} slike/vezniki-pravokotnik.svg
   :alt: Pravokotnik z oglišči (1, -1), (3, -1), (3, 2) in (1, 2). Stranici na premicah x = 1 in y = 2 sta polni, stranici na premicah x = 3 in y = -1 sta črtkani. Puščici na polnih stranicah kažeta proti ogliščema (1, -1) in (3, 2).
   :width: 250px
   :align: center
   :::

2. Množica je unija premice $x = -1$ in polravnine nad premico $y = 2$. Premica $y = 2$ ne spada v množico.

   :::{image} slike/vezniki-unija.svg
   :alt: Navpična premica x = -1 s polno črto in polravnina nad črtkano premico y = 2.
   :width: 250px
   :align: center
   :::

3. Nobeno število ni hkrati manjše od $-2$ in večje od $1$, zato je množica prazna.

4. Produkt je negativen, ko imata koordinati različna predznaka:

   $$
   (x > 0 \land y < 0) \lor (x < 0 \land y > 0)
   $$

   Množica je unija II. in IV. kvadranta. Osi ne spadata v množico, ker je na njih produkt enak $0$.

   :::{image} slike/vezniki-kvadranta.svg
   :alt: Drugi in četrti kvadrant, osi sta narisani črtkano.
   :width: 250px
   :align: center
   :::
::::

:::{exercise}
:label: koordinatni-sistem-index-absolutna-vrednost

V pravokotnem koordinatnem sistemu nariši množico vseh točk $T(x, y)$, za katere velja:

1. $|x| = 2$,
2. $|y| < 1$,
3. $|x| \ge 3$,
4. $1 < |x| \le 3$.
:::

::::{solution} koordinatni-sistem-index-absolutna-vrednost
:class: dropdown

1. Pogoj zapišemo kot $(x = -2) \lor (x = 2)$. Množica je unija navpičnih premic $x = -2$ in $x = 2$.

   :::{image} slike/absolutna-premici.svg
   :alt: Navpični premici x = -2 in x = 2.
   :width: 250px
   :align: center
   :::

2. Pogoj zapišemo kot $(y > -1) \land (y < 1)$. Množica je vodoravni pas med premicama $y = -1$ in $y = 1$, premici
   ne spadata v množico.

   :::{image} slike/absolutna-pas.svg
   :alt: Vodoravni pas med črtkanima premicama y = -1 in y = 1.
   :width: 250px
   :align: center
   :::

3. Pogoj zapišemo kot $(x \le -3) \lor (x \ge 3)$. Množica je unija polravnin levo od premice $x = -3$ in desno od
   premice $x = 3$, premici spadata v množico.

   :::{image} slike/absolutna-polravnini.svg
   :alt: Polravnina levo od premice x = -3 in polravnina desno od premice x = 3, obe premici sta narisani s polno črto.
   :width: 250px
   :align: center
   :::

4. Pogoj zapišemo kot $(-3 \le x < -1) \lor (1 < x \le 3)$. Množica je unija dveh navpičnih pasov. Premici $x = -3$ in
   $x = 3$ spadata v množico, premici $x = -1$ in $x = 1$ pa ne.

   :::{image} slike/absolutna-pasova.svg
   :alt: Navpična pasova med premicama x = -3 in x = -1 ter med premicama x = 1 in x = 3. Premici x = -3 in x = 3 sta polni, premici x = -1 in x = 1 sta črtkani.
   :width: 250px
   :align: center
   :::
::::

:::{exercise}
:label: koordinatni-sistem-index-razdalja

Izračunaj razdaljo med točkama:

1. $A(-2, 3)$ in $B(5, 3)$,
2. $C(1, -4)$ in $D(1, 2)$,
3. $E(1, 2)$ in $F(4, 6)$,
4. $G(1, 2)$ in $H(4, 8)$.
:::

::::{solution} koordinatni-sistem-index-razdalja
:class: dropdown

1. Točki imata enako drugo koordinato, zato je razdalja enaka razliki prvih koordinat: $d(A, B) = 5 - (-2) = 7$.

2. Točki imata enako prvo koordinato, zato je razdalja enaka razliki drugih koordinat: $d(C, D) = 2 - (-4) = 6$.

3. Daljica $EF$ je hipotenuza pravokotnega trikotnika s katetama $4 - 1 = 3$ in $6 - 2 = 4$. Po Pitagorovem izreku je

   $$
   d(E, F) = \sqrt{3^2 + 4^2} = \sqrt{25} = 5
   $$

   :::{image} slike/razdalja-pitagora.svg
   :alt: Točki E(1, 2) in F(4, 6) z daljico d med njima. Daljica je hipotenuza pravokotnega trikotnika z vodoravno kateto 3 in navpično kateto 4.
   :width: 270px
   :align: center
   :::

   Enako za poljubni točki $T_1(x_1, y_1)$ in $T_2(x_2, y_2)$ dobimo formulo

   $$
   d(T_1, T_2) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
   $$

4. Uporabimo formulo in koren delno korenimo:

   $$
   d(G, H) = \sqrt{(4 - 1)^2 + (8 - 2)^2} = \sqrt{9 + 36} = \sqrt{45} = \sqrt{9 \cdot 5} = 3\sqrt{5}
   $$
::::

:::{exercise}
:label: koordinatni-sistem-index-razdalja-uporaba

1. Izračunaj razdaljo med točkama $K(-1, -2)$ in $L(3, 4)$.
2. Katera od točk $A(5, 1)$, $B(-3, 4)$ in $C(2, -5)$ je najbližje izhodišču?
3. Na zemljevidu je vpeljan pravokotni koordinatni sistem, v katerem ena enota pomeni $100\,\mathrm{m}$. Hiša stoji v
   točki $H(-3, 2)$, šola pa v točki $S(5, 8)$. Kolikšna je zračna razdalja med hišo in šolo?
4. Določi število $a$, da bo razdalja med točkama $M(a, 3)$ in $N(2, -1)$ enaka $5$.
5. Na osi $x$ poišči točko, ki je enako oddaljena od točk $A(2, 5)$ in $B(6, 1)$.
:::

:::{solution} koordinatni-sistem-index-razdalja-uporaba
:class: dropdown

1. Uporabimo formulo in koren delno korenimo:

   $$
   d(K, L) = \sqrt{(3 - (-1))^2 + (4 - (-2))^2} = \sqrt{16 + 36} = \sqrt{52} = \sqrt{4 \cdot 13} = 2\sqrt{13}
   $$

2. Izračunamo razdalje od izhodišča $O(0, 0)$:

   $$
   \begin{aligned}
   d(O, A) &= \sqrt{5^2 + 1^2} = \sqrt{26} \\
   d(O, B) &= \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5 \\
   d(O, C) &= \sqrt{2^2 + (-5)^2} = \sqrt{29}
   \end{aligned}
   $$

   Ker je $25 < 26 < 29$, je izhodišču najbližje točka $B$.

3. Razdalja na zemljevidu je

   $$
   d(H, S) = \sqrt{(5 - (-3))^2 + (8 - 2)^2} = \sqrt{64 + 36} = \sqrt{100} = 10
   $$

   Deset enot pomeni $10 \cdot 100\,\mathrm{m} = 1000\,\mathrm{m}$. Zračna razdalja med hišo in šolo je $1\,\mathrm{km}$.

4. Razdaljo zapišemo s formulo in enačbo kvadriramo:

   $$
   (2 - a)^2 + (-1 - 3)^2 = 25
   $$

   Dobimo $(2 - a)^2 = 9$, torej je $2 - a = 3$ ali $2 - a = -3$. Rešitvi sta $a = -1$ in $a = 5$.

5. Iskana točka leži na osi $x$, zato ima obliko $T(t, 0)$. Enačbo $d(T, A) = d(T, B)$ kvadriramo:

   $$
   (t - 2)^2 + 5^2 = (t - 6)^2 + 1^2
   $$

   Člena $t^2$ se odštejeta in dobimo $-4t + 29 = -12t + 37$, torej $t = 1$. Iskana točka je $T(1, 0)$.
:::
