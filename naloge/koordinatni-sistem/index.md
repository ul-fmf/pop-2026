# Razdalja in ploščina

:::{exercise}
:label: koordinatni-sistem-razdalja-ploscina-enakokraki

V koordinatni ravnini so dane točke $A(-2, 1)$, $B(4, -1)$ in $C(2, 5)$. Pokaži, da je trikotnik $ABC$ enakokrak, in
izračunaj njegovo ploščino.
:::

:::{solution} koordinatni-sistem-razdalja-ploscina-enakokraki
:class: dropdown

Dolžine stranic izračunamo s formulo za razdaljo med točkama $T_1(x_1, y_1)$ in $T_2(x_2, y_2)$:

$$
d(T_1, T_2) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

Dobimo

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - (-2))^2 + (-1 - 1)^2} = \sqrt{36 + 4} = \sqrt{40} = 2\sqrt{10} \\
d(B, C) &= \sqrt{(2 - 4)^2 + (5 - (-1))^2} = \sqrt{4 + 36} = \sqrt{40} = 2\sqrt{10} \\
d(A, C) &= \sqrt{(2 - (-2))^2 + (5 - 1)^2} = \sqrt{16 + 16} = \sqrt{32} = 4\sqrt{2}
\end{aligned}
$$

Stranici $AB$ in $BC$ sta enako dolgi, zato je trikotnik $ABC$ enakokrak z vrhom v točki $B$.

Ploščino trikotnika z oglišči $A(x_1, y_1)$, $B(x_2, y_2)$ in $C(x_3, y_3)$ izračunamo s formulo

$$
S = \frac{1}{2} \left| (x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1) \right|
$$

Vstavimo koordinate točk:

$$
S = \frac{1}{2} \left| 6 \cdot 4 - 4 \cdot (-2) \right| = \frac{1}{2} \cdot 32 = 16
$$

Ploščina trikotnika $ABC$ je $16$.
:::
zdaj je ok