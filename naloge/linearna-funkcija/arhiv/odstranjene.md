# Odstranjene naloge

:::{exercise}
:label: linearna-funkcija-index-odvisnost-tabela

V preglednicah so vrednosti treh odvisnosti spremenljivke $y$ od spremenljivke $x$. Za vsako ugotovi, ali je linearna.
Če je, zapiši predpis.

**Odvisnost A**

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $y$ | $1$ | $4$ | $7$ | $10$ | $13$ |

**Odvisnost B**

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $y$ | $1$ | $2$ | $4$ | $8$ | $16$ |

**Odvisnost C**

| $x$ | $0$ | $1$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| $y$ | $10$ | $8$ | $4$ | $2$ |
:::

:::{solution} linearna-funkcija-index-odvisnost-tabela
:class: dropdown

Odvisnost je linearna, če je diferenčni količnik $\frac{\Delta y}{\Delta x}$ pri vseh parih točk enak.

**A:** Pri sosednjih točkah dobimo $\frac{4 - 1}{1 - 0} = 3$, $\frac{7 - 4}{1} = 3$, $\frac{10 - 7}{1} = 3$ in
$\frac{13 - 10}{1} = 3$. Količnik je vedno $3$, zato je odvisnost linearna. Smerni koeficient je $3$, začetna vrednost
pa $y(0) = 1$, torej $y = 3x + 1$.

**B:** Količniki so $1$, $2$, $4$ in $8$. Niso enaki, zato odvisnost ni linearna.

**C:** Razmik med vrednostmi $x$ ni enak, zato računamo količnike: $\frac{8 - 10}{1 - 0} = -2$,
$\frac{4 - 8}{3 - 1} = -2$ in $\frac{2 - 4}{4 - 3} = -2$. Količnik je vedno $-2$, zato je odvisnost linearna. Začetna
vrednost je $y(0) = 10$, torej $y = -2x + 10$.

Linearni sta odvisnosti A, $y = 3x + 1$, in C, $y = -2x + 10$. Odvisnost B ni linearna.
:::

:::{exercise}
:label: linearna-funkcija-index-odvisnost-opis

Ugotovi, ali je odvisnost linearna. Če je, zapiši predpis.

- a) Obseg kvadrata $o$ v odvisnosti od dolžine stranice $a$.
- b) Ploščina kvadrata $p$ v odvisnosti od dolžine stranice $a$.
- c) Cena $c$ jabolk v odvisnosti od mase $m$ v kilogramih, če kilogram stane $1{,}80$ €.
- d) Število bakterij $N$ po $t$ urah, če jih je na začetku $100$ in se njihovo število vsako uro podvoji.
:::

:::{solution} linearna-funkcija-index-odvisnost-opis
:class: dropdown

- a) Obseg kvadrata je $o = 4a$. To je linearna odvisnost s smernim koeficientom $4$ in začetno vrednostjo $0$.
- b) Ploščina kvadrata je $p = a^2$. Spremenljivka nastopa v drugi potenci, zato odvisnost ni linearna.
- c) Cena je $c = 1{,}8m$. To je linearna odvisnost s smernim koeficientom $1{,}8$ in začetno vrednostjo $0$.
- d) Število bakterij je $N = 100 \cdot 2^t$, torej $100$, $200$, $400$, $800$ … Prirastek v vsaki uri je drugačen
  ($100$, $200$, $400$), zato odvisnost ni linearna.

Linearni sta odvisnosti a), $o = 4a$, in c), $c = 1{,}8m$.
:::

:::{exercise}
:label: linearna-funkcija-index-pravokotni-trikotnik

Pokaži, da je trikotnik $ABC$ z oglišči $A(1, 2)$, $B(5, 4)$ in $C(0, 4)$ pravokoten. Pri katerem oglišču je pravi kot?
:::

:::{solution} linearna-funkcija-index-pravokotni-trikotnik
:class: dropdown

Izračunamo smerne koeficiente stranic:

$$
k_{AB} = \frac{4 - 2}{5 - 1} = \frac{1}{2}, \qquad k_{AC} = \frac{4 - 2}{0 - 1} = -2, \qquad k_{BC} = \frac{4 - 4}{0 - 5} = 0
$$

Produkt smernih koeficientov stranic $AB$ in $AC$ je $\frac{1}{2} \cdot (-2) = -1$, zato sta ti stranici pravokotni.
Produkta, ki bi vsebovala $k_{BC}$, nista enaka $-1$.

Trikotnik je pravokoten, pravi kot je pri oglišču $A$.
:::

:::{exercise}
:label: linearna-funkcija-index-enacbe-ekvivalentne

Katere od enačb so ekvivalentne enačbi $2x - 6 = 0$?

- a) $x + 1 = 4$
- b) $4x = 12$
- c) $x^2 = 9$
- d) $\frac{x}{3} = 1$
:::

:::{solution} linearna-funkcija-index-enacbe-ekvivalentne
:class: dropdown

Enačbi sta ekvivalentni, če imata enaki množici rešitev. Enačba $2x - 6 = 0$ ima rešitev $x = 3$ in nobene druge.

- a) Iz $x + 1 = 4$ dobimo $x = 3$. Enačbi sta ekvivalentni.
- b) Iz $4x = 12$ dobimo $x = 3$. Enačbi sta ekvivalentni.
- c) Enačba $x^2 = 9$ ima rešitvi $x = 3$ in $x = -3$. Množici rešitev nista enaki, zato enačbi nista ekvivalentni.
- d) Iz $\frac{x}{3} = 1$ dobimo $x = 3$. Enačbi sta ekvivalentni.

Enačbi $2x - 6 = 0$ so ekvivalentne enačbe a), b) in d).
:::

:::{exercise}
:label: linearna-funkcija-index-neenacbe-sistem

Reši sistem neenačb

$$
\begin{aligned}
3x - 2 &> 4 \\
5 - x &\ge 1
\end{aligned}
$$
:::

:::{solution} linearna-funkcija-index-neenacbe-sistem
:class: dropdown

Vsako neenačbo rešimo posebej. Iz prve dobimo $3x > 6$, torej $x > 2$. Iz druge dobimo $-x \ge -4$, torej
$x \le 4$ (znak se obrne, ker delimo z $-1$).

Rešitev sistema je presek obeh rešitev: $x > 2$ in hkrati $x \le 4$. Za preizkus vstavimo $x = 3$: $7 > 4$ in
$2 \ge 1$ veljata.

Rešitev sistema je interval $(2, 4]$.
:::

:::{exercise}
:label: linearna-funkcija-index-taksi

Taksi zaračuna začetno ceno $3$ € in $1{,}20$ € za vsak prevožen kilometer. Drugo podjetje zaračuna $1{,}50$ € za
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
$c_1(20) = 27$ € in $c_2(20) = 30$ €.

Ceni sta enaki pri $10\,\mathrm{km}$, pri daljših poteh pa je ceneje prvo podjetje.
:::

:::{exercise}
:label: linearna-funkcija-index-model-vrednotenje-cisterna

Iz cisterne s $600$ litri vode voda enakomerno odteka. Količino vode v cisterni opisuje model $V(t) = 600 - 25t$,
kjer je $V$ količina v litrih in $t$ čas v minutah.

- a) Koliko vode je v cisterni po $8$ minutah?
- b) Po koliko minutah je v cisterni $150$ litrov vode?
- c) Kaj model napove po $30$ minutah? Ali je to smiselno? Za katere vrednosti $t$ model velja?
:::

:::{solution} linearna-funkcija-index-model-vrednotenje-cisterna
:class: dropdown

- a) $V(8) = 600 - 25 \cdot 8 = 400$.
- b) Rešimo enačbo $600 - 25t = 150$. Dobimo $25t = 450$, torej $t = 18$.
- c) $V(30) = 600 - 25 \cdot 30 = -150$. Količina vode ne more biti negativna, zato napoved ni smiselna. Cisterna je
  prazna, ko je $V(t) = 0$, torej pri $600 - 25t = 0$, to je pri $t = 24$. Model velja za $0 \le t \le 24$.

Po $8$ minutah je v cisterni $400$ litrov vode, $150$ litrov pa je po $18$ minutah. Napoved za $30$ minut ni smiselna,
ker je cisterna prazna že po $24$ minutah.
:::

:::{exercise}
:label: linearna-funkcija-index-tri-premice

Dane so premice $p$: $y = 2x - 3$, $q$: $6x - 3y = 9$ in $r$: $x + 2y = 4$. Določi medsebojno lego vsakega para
premic.
:::

:::{solution} linearna-funkcija-index-tri-premice
:class: dropdown

Vse enačbe zapišemo v eksplicitni obliki. Enačba premice $q$ je $-3y = -6x + 9$, torej $y = 2x - 3$. Enačba premice $r$
je $2y = -x + 4$, torej $y = -\frac{1}{2}x + 2$. Smerni koeficienti so $k_p = 2$, $k_q = 2$ in $k_r = -\frac{1}{2}$.

- Premici $p$ in $q$ imata enak smerni koeficient in enak začetni člen, zato sovpadata.
- Za premici $p$ in $r$ velja $k_p \cdot k_r = 2 \cdot \left(-\frac{1}{2}\right) = -1$, zato sta pravokotni.
- Ker $q$ sovpada s $p$, sta tudi premici $q$ in $r$ pravokotni.

Premici $p$ in $q$ sovpadata, premica $r$ pa je pravokotna na obe.
:::

:::{exercise}
:label: linearna-funkcija-index-sistem-eliminacija

Reši sistem enačb

$$
\begin{aligned}
2x + 3y &= 1 \\
3x - 2y &= 8
\end{aligned}
$$
:::

:::{solution} linearna-funkcija-index-sistem-eliminacija
:class: dropdown

Spremenljivko $y$ bomo odpravili. Prvo enačbo pomnožimo z $2$, drugo pa s $3$:

$$
\begin{aligned}
4x + 6y &= 2 \\
9x - 6y &= 24
\end{aligned}
$$

Enačbi seštejemo: $13x = 26$, torej $x = 2$. Vrednost vstavimo v prvo enačbo: $4 + 3y = 1$, torej $y = -1$.

Za preizkus vstavimo v drugo enačbo: $3 \cdot 2 - 2 \cdot (-1) = 8$.

Rešitev sistema je $x = 2$, $y = -1$.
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
