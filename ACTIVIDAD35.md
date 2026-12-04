
\documentclass[12pt]{article}
\usepackage[spanish]{babel}
\usepackage{amsmath}
\usepackage{amssymb}
\usepackage[margin=2.5cm]{geometry}

\begin{document}

\begin{center}
    \Large \textbf{Serie de ejercicios: 53 al 68}
\end{center}

\section*{Regla de Cramer}

\subsection*{Ejercicio 53}

Resolver el sistema:

\[
\begin{cases}
-3x-3y+3z=-12\\
5x+y-z=8\\
2x=2
\end{cases}
\]

Calculamos el determinante principal:

\[
D=
\begin{vmatrix}
-3&-3&3\\
5&1&-1\\
2&0&0
\end{vmatrix}=0
\]

Como $D=0$, no existe una solución única. Despejamos:

\[
2x=2 \quad \Rightarrow \quad x=1
\]

Sustituimos en la segunda ecuación:

\[
5(1)+y-z=8
\]

\[
y-z=3
\]

\[
y=z+3
\]

Tomamos $z=t$. Por lo tanto:

\[
\boxed{x=1,\quad y=t+3,\quad z=t}
\]

El sistema tiene infinitas soluciones.

\subsection*{Ejercicio 54}

Resolver el sistema:

\[
\begin{cases}
5b-5c=10\\
a-2c=-13\\
-4a+2b-6c=8
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
0&5&-5\\
1&0&-2\\
-4&2&-6
\end{vmatrix}=60
\]

Determinantes modificados:

\[
D_a=
\begin{vmatrix}
10&5&-5\\
-13&0&-2\\
8&2&-6
\end{vmatrix}=-300
\]

\[
D_b=
\begin{vmatrix}
0&10&-5\\
1&-13&-2\\
-4&8&-6
\end{vmatrix}=360
\]

\[
D_c=
\begin{vmatrix}
0&5&10\\
1&0&-13\\
-4&2&8
\end{vmatrix}=240
\]

Aplicamos la regla de Cramer:

\[
a=\frac{D_a}{D}=\frac{-300}{60}=-5
\]

\[
b=\frac{D_b}{D}=\frac{360}{60}=6
\]

\[
c=\frac{D_c}{D}=\frac{240}{60}=4
\]

\[
\boxed{a=-5,\quad b=6,\quad c=4}
\]

\subsection*{Ejercicio 55}

Resolver el sistema:

\[
\begin{cases}
x-z=2\\
-4x+6y=-10\\
-6x+5y-z=-21
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
1&0&-1\\
-4&6&0\\
-6&5&-1
\end{vmatrix}=-22
\]

Determinantes modificados:

\[
D_x=
\begin{vmatrix}
2&0&-1\\
-10&6&0\\
-21&5&-1
\end{vmatrix}=-88
\]

\[
D_y=
\begin{vmatrix}
1&2&-1\\
-4&-10&0\\
-6&-21&-1
\end{vmatrix}=-22
\]

\[
D_z=
\begin{vmatrix}
1&0&2\\
-4&6&-10\\
-6&5&-21
\end{vmatrix}=-44
\]

Calculamos las incógnitas:

\[
x=\frac{D_x}{D}=\frac{-88}{-22}=4
\]

\[
y=\frac{D_y}{D}=\frac{-22}{-22}=1
\]

\[
z=\frac{D_z}{D}=\frac{-44}{-22}=2
\]

\[
\boxed{x=4,\quad y=1,\quad z=2}
\]

\subsection*{Ejercicio 56}

Resolver el sistema:

\[
\begin{cases}
4x-6y+z=-3\\
2x=-6\\
3x-4y-2z=5
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
4&-6&1\\
2&0&0\\
3&-4&-2
\end{vmatrix}=-32
\]

Determinantes modificados:

\[
D_x=
\begin{vmatrix}
-3&-6&1\\
-6&0&0\\
5&-4&-2
\end{vmatrix}=96
\]

\[
D_y=
\begin{vmatrix}
4&-3&1\\
2&-6&0\\
3&5&-2
\end{vmatrix}=64
\]

\[
D_z=
\begin{vmatrix}
4&-6&-3\\
2&0&-6\\
3&-4&5
\end{vmatrix}=96
\]

Aplicamos la regla de Cramer:

\[
x=\frac{96}{-32}=-3
\]

\[
y=\frac{64}{-32}=-2
\]

\[
z=\frac{96}{-32}=-3
\]

\[
\boxed{x=-3,\quad y=-2,\quad z=-3}
\]

\subsection*{Ejercicio 57}

Resolver el sistema:

\[
\begin{cases}
-x+2y-5z=26\\
-x-4y+z=-16\\
-y+z=-7
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
-1&2&-5\\
-1&-4&1\\
0&-1&1
\end{vmatrix}=0
\]

Como $D=0$, despejamos las incógnitas.

De la tercera ecuación:

\[
-y+z=-7
\]

\[
y=z+7
\]

Sustituimos en la segunda ecuación:

\[
-x-4(z+7)+z=-16
\]

\[
-x-4z-28+z=-16
\]

\[
-x-3z=12
\]

\[
x=-3z-12
\]

Tomamos $z=t$:

\[
\boxed{x=-3t-12,\quad y=t+7,\quad z=t}
\]

El sistema tiene infinitas soluciones.

\subsection*{Ejercicio 58}

Resolver el sistema:

\[
\begin{cases}
-3x-5y-z=11\\
-4z=-12\\
5x-y+z=17
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
-3&-5&-1\\
0&0&-4\\
5&-1&1
\end{vmatrix}=112
\]

Determinantes modificados:

\[
D_x=224,\qquad D_y=-448,\qquad D_z=336
\]

Aplicamos la regla de Cramer:

\[
x=\frac{224}{112}=2
\]

\[
y=\frac{-448}{112}=-4
\]

\[
z=\frac{336}{112}=3
\]

\[
\boxed{x=2,\quad y=-4,\quad z=3}
\]

\subsection*{Ejercicio 59}

Resolver el sistema:

\[
\begin{cases}
-6r+s-3t=-2\\
3r-t=-15\\
6r-5s=-8
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
-6&1&-3\\
3&0&-1\\
6&-5&0
\end{vmatrix}=69
\]

Determinantes modificados:

\[
D_r=-207,\qquad D_s=-138,\qquad D_t=414
\]

Aplicamos la regla de Cramer:

\[
r=\frac{-207}{69}=-3
\]

\[
s=\frac{-138}{69}=-2
\]

\[
t=\frac{414}{69}=6
\]

\[
\boxed{r=-3,\quad s=-2,\quad t=6}
\]

\subsection*{Ejercicio 60}

Resolver el sistema:

\[
\begin{cases}
5a+4b=-16\\
2a+4b+4c=-24\\
6a+c=-2
\end{cases}
\]

Determinante principal:

\[
D=
\begin{vmatrix}
5&4&0\\
2&4&4\\
6&0&1
\end{vmatrix}=108
\]

Determinantes modificados:

\[
D_a=0,\qquad D_b=-432,\qquad D_c=-216
\]

Aplicamos la regla de Cramer:

\[
a=\frac{0}{108}=0
\]

\[
b=\frac{-432}{108}=-4
\]

\[
c=\frac{-216}{108}=-2
\]

\[
\boxed{a=0,\quad b=-4,\quad c=-2}
\]

\section*{Ecuaciones matriciales}

\subsection*{Ejercicio 61}

Despejar la matriz $X$:

\[
\begin{bmatrix}
0&0\\
5&-5
\end{bmatrix}
X-
\begin{bmatrix}
6\\
2
\end{bmatrix}
=
\begin{bmatrix}
-6\\
8
\end{bmatrix}
\]

Pasamos el vector al otro lado:

\[
\begin{bmatrix}
0&0\\
5&-5
\end{bmatrix}
X=
\begin{bmatrix}
-6\\
8
\end{bmatrix}
+
\begin{bmatrix}
6\\
2
\end{bmatrix}
\]

\[
\begin{bmatrix}
0&0\\
5&-5
\end{bmatrix}
X=
\begin{bmatrix}
0\\
10
\end{bmatrix}
\]

Sea $X=\begin{bmatrix}x\\y\end{bmatrix}$:

\[
\begin{cases}
0=0\\
5x-5y=10
\end{cases}
\]

\[
x-y=2
\]

\[
\boxed{X=\begin{bmatrix}t+2\\t\end{bmatrix}}
\]

El sistema tiene infinitas soluciones.

\subsection*{Ejercicio 62}

Despejar la matriz $Z$:

\[
\begin{bmatrix}
10&5\\
2&0
\end{bmatrix}Z+
\begin{bmatrix}
-1&1\\
-2&-7
\end{bmatrix}
=
\begin{bmatrix}
29&16\\
14&-7
\end{bmatrix}
\]

Restamos la segunda matriz:

\[
\begin{bmatrix}
10&5\\
2&0
\end{bmatrix}Z=
\begin{bmatrix}
30&15\\
16&0
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
Z=
\begin{bmatrix}
10&5\\
2&0
\end{bmatrix}^{-1}
\begin{bmatrix}
30&15\\
16&0
\end{bmatrix}
\]

Calculamos la inversa:

\[
A^{-1}=
\begin{bmatrix}
0&\frac{1}{2}\\
\frac{1}{5}&-1
\end{bmatrix}
\]

Multiplicamos:

\[
Z=
\begin{bmatrix}
0&\frac{1}{2}\\
\frac{1}{5}&-1
\end{bmatrix}
\begin{bmatrix}
30&15\\
16&0
\end{bmatrix}
\]

\[
Z=
\begin{bmatrix}
8&0\\
-10&3
\end{bmatrix}
\]

\[
\boxed{Z=\begin{bmatrix}8&0\\-10&3\end{bmatrix}}
\]

\subsection*{Ejercicio 63}

Despejar la matriz $C$:

\[
\begin{bmatrix}
6\\
0
\end{bmatrix}
=
\begin{bmatrix}
-3&-2\\
7&8
\end{bmatrix}C+
\begin{bmatrix}
5\\
-11
\end{bmatrix}
\]

Restamos el vector:

\[
\begin{bmatrix}
-3&-2\\
7&8
\end{bmatrix}C=
\begin{bmatrix}
1\\
11
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
C=
\begin{bmatrix}
-3&-2\\
7&8
\end{bmatrix}^{-1}
\begin{bmatrix}
1\\
11
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
-\frac{4}{5}&-\frac{1}{5}\\
\frac{7}{10}&\frac{3}{10}
\end{bmatrix}
\]

Multiplicamos:

\[
C=
\begin{bmatrix}
-\frac{4}{5}&-\frac{1}{5}\\
\frac{7}{10}&\frac{3}{10}
\end{bmatrix}
\begin{bmatrix}
1\\
11
\end{bmatrix}
\]

\[
C=
\begin{bmatrix}
-3\\
4
\end{bmatrix}
\]

\[
\boxed{C=\begin{bmatrix}-3\\4\end{bmatrix}}
\]

\subsection*{Ejercicio 64}

Despejar la matriz $Y$:

\[
\begin{bmatrix}
6&-37\\
-4&-47
\end{bmatrix}
=
\begin{bmatrix}
11&-2\\
5&-2
\end{bmatrix}
-
\left(
\begin{bmatrix}
-2&3\\
-3&3
\end{bmatrix}Y
\right)
\]

Pasamos el producto matricial al otro lado:

\[
\begin{bmatrix}
-2&3\\
-3&3
\end{bmatrix}Y
=
\begin{bmatrix}
11&-2\\
5&-2
\end{bmatrix}
-
\begin{bmatrix}
6&-37\\
-4&-47
\end{bmatrix}
\]

\[
\begin{bmatrix}
-2&3\\
-3&3
\end{bmatrix}Y
=
\begin{bmatrix}
5&35\\
9&45
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
Y=
\begin{bmatrix}
-2&3\\
-3&3
\end{bmatrix}^{-1}
\begin{bmatrix}
5&35\\
9&45
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
1&-1\\
1&-\frac{2}{3}
\end{bmatrix}
\]

Multiplicamos:

\[
Y=
\begin{bmatrix}
1&-1\\
1&-\frac{2}{3}
\end{bmatrix}
\begin{bmatrix}
5&35\\
9&45
\end{bmatrix}
\]

\[
Y=
\begin{bmatrix}
-4&-10\\
-1&5
\end{bmatrix}
\]

\[
\boxed{Y=\begin{bmatrix}-4&-10\\-1&5\end{bmatrix}}
\]

\subsection*{Ejercicio 65}

Despejar la matriz $C$:

\[
\begin{bmatrix}
-23&-5\\
31&-5
\end{bmatrix}
=
\begin{bmatrix}
-2&5\\
2&-6
\end{bmatrix}C-
\begin{bmatrix}
-3&-2\\
3&9
\end{bmatrix}
\]

Sumamos la segunda matriz:

\[
\begin{bmatrix}
-2&5\\
2&-6
\end{bmatrix}C=
\begin{bmatrix}
-26&-7\\
34&4
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
C=
\begin{bmatrix}
-2&5\\
2&-6
\end{bmatrix}^{-1}
\begin{bmatrix}
-26&-7\\
34&4
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
-3&-\frac{5}{2}\\
-1&-1
\end{bmatrix}
\]

Multiplicamos:

\[
C=
\begin{bmatrix}
-3&-\frac{5}{2}\\
-1&-1
\end{bmatrix}
\begin{bmatrix}
-26&-7\\
34&4
\end{bmatrix}
\]

\[
C=
\begin{bmatrix}
-7&11\\
-8&3
\end{bmatrix}
\]

\[
\boxed{C=\begin{bmatrix}-7&11\\-8&3\end{bmatrix}}
\]

\subsection*{Ejercicio 66}

Despejar la matriz $X$:

\[
\begin{bmatrix}
11&9\\
4&-8
\end{bmatrix}
+
\begin{bmatrix}
2&6\\
-1&-1
\end{bmatrix}X
=
\begin{bmatrix}
1&-13\\
7&-5
\end{bmatrix}
\]

Restamos la primera matriz:

\[
\begin{bmatrix}
2&6\\
-1&-1
\end{bmatrix}X=
\begin{bmatrix}
-10&-22\\
3&3
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
X=
\begin{bmatrix}
2&6\\
-1&-1
\end{bmatrix}^{-1}
\begin{bmatrix}
-10&-22\\
3&3
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
-\frac{1}{4}&-\frac{3}{2}\\
\frac{1}{4}&\frac{1}{2}
\end{bmatrix}
\]

Multiplicamos:

\[
X=
\begin{bmatrix}
-\frac{1}{4}&-\frac{3}{2}\\
\frac{1}{4}&\frac{1}{2}
\end{bmatrix}
\begin{bmatrix}
-10&-22\\
3&3
\end{bmatrix}
\]

\[
X=
\begin{bmatrix}
-2&1\\
-1&-4
\end{bmatrix}
\]

\[
\boxed{X=\begin{bmatrix}-2&1\\-1&-4\end{bmatrix}}
\]

\subsection*{Ejercicio 67}

Despejar la matriz $Y$:

\[
\begin{bmatrix}
-25\\
-9
\end{bmatrix}
=
\begin{bmatrix}
-2\\
10
\end{bmatrix}
+
\begin{bmatrix}
-4&-11\\
-2&-7
\end{bmatrix}Y
\]

Restamos el vector:

\[
\begin{bmatrix}
-4&-11\\
-2&-7
\end{bmatrix}Y=
\begin{bmatrix}
-23\\
-19
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
Y=
\begin{bmatrix}
-4&-11\\
-2&-7
\end{bmatrix}^{-1}
\begin{bmatrix}
-23\\
-19
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
-\frac{7}{6}&\frac{11}{6}\\
\frac{1}{3}&-\frac{2}{3}
\end{bmatrix}
\]

Multiplicamos:

\[
Y=
\begin{bmatrix}
-\frac{7}{6}&\frac{11}{6}\\
\frac{1}{3}&-\frac{2}{3}
\end{bmatrix}
\begin{bmatrix}
-23\\
-19
\end{bmatrix}
\]

\[
Y=
\begin{bmatrix}
-8\\
5
\end{bmatrix}
\]

\[
\boxed{Y=\begin{bmatrix}-8\\5\end{bmatrix}}
\]

\subsection*{Ejercicio 68}

Despejar la matriz $X$:

\[
\begin{bmatrix}
0\\
-4
\end{bmatrix}
-
\left(
\begin{bmatrix}
3&2\\
1&3
\end{bmatrix}X
\right)
=
\begin{bmatrix}
9\\
6
\end{bmatrix}
\]

Pasamos el producto matricial al otro lado:

\[
\begin{bmatrix}
3&2\\
1&3
\end{bmatrix}X=
\begin{bmatrix}
0\\
-4
\end{bmatrix}
-
\begin{bmatrix}
9\\
6
\end{bmatrix}
\]

\[
\begin{bmatrix}
3&2\\
1&3
\end{bmatrix}X=
\begin{bmatrix}
-9\\
-10
\end{bmatrix}
\]

Multiplicamos por la inversa:

\[
X=
\begin{bmatrix}
3&2\\
1&3
\end{bmatrix}^{-1}
\begin{bmatrix}
-9\\
-10
\end{bmatrix}
\]

La inversa es:

\[
A^{-1}=
\begin{bmatrix}
\frac{3}{7}&-\frac{2}{7}\\
-\frac{1}{7}&\frac{3}{7}
\end{bmatrix}
\]

Multiplicamos:

\[
X=
\begin{bmatrix}
\frac{3}{7}&-\frac{2}{7}\\
-\frac{1}{7}&\frac{3}{7}
\end{bmatrix}
\begin{bmatrix}
-9\\
-10
\end{bmatrix}
\]

\[
X=
\begin{bmatrix}
-1\\
-3
\end{bmatrix}
\]

\[
\boxed{X=\begin{bmatrix}-1\\-3\end{bmatrix}}
\]

\end{document}
