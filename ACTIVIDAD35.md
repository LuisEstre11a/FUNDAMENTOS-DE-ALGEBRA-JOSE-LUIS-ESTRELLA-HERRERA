# Regla de Cramer y ecuaciones matriciales (ejercicios 53–68)

---

# Parte 1: Regla de Cramer

## 53) 

$$\begin{cases}-3x-3y+3z=-12\\ 5x+y-z=8\\ 2x=2\end{cases}$$

**Determinante del sistema** (desarrollo por la fila 3, que es $(2,0,0)$):

$$D=\begin{vmatrix}-3&-3&3\\5&1&-1\\2&0&0\end{vmatrix}=2\cdot\begin{vmatrix}-3&3\\1&-1\end{vmatrix}=2\,(3-3)=0$$

**Numerador de $x$:**

$$D_x=\begin{vmatrix}-12&-3&3\\8&1&-1\\2&0&0\end{vmatrix}=2\,(3-3)=0$$

Los demás determinantes también dan cero ($D_y=0$ y $D_z=0$). Como $D=0$, **Cramer no da una solución única**. Se resuelve directamente:

- De $2x=2$: $x=1$.
- Sustituyendo en la 1.ª: $-3-3y+3z=-12 \Rightarrow -y+z=-3 \Rightarrow z=y-3$.
- Sustituyendo en la 2.ª: $5+y-z=8 \Rightarrow z=y-3$ (la misma ecuación).

**Resultado:** infinitas soluciones, con $t\in\mathbb{R}$:

$$x=1,\; y=t,\; z=t-3$$

---

## 54)

$$\begin{cases}5b-5c=10\\ a-2c=-13\\ -4a+2b-6c=8\end{cases}$$

Orden de variables: $(a,b,c)$.

$$D=\begin{vmatrix}0&5&-5\\1&0&-2\\-4&2&-6\end{vmatrix}=0-5(-6-8)+(-5)(2-0)=70-10=60$$

$$D_a=\begin{vmatrix}10&5&-5\\-13&0&-2\\8&2&-6\end{vmatrix}=10(4)-5(78+16)-5(-26)=40-470+130=-300$$

$$D_b=\begin{vmatrix}0&10&-5\\1&-13&-2\\-4&8&-6\end{vmatrix}=0-10(-6-8)-5(8-52)=140+220=360$$

$$D_c=\begin{vmatrix}0&5&10\\1&0&-13\\-4&2&8\end{vmatrix}=0-5(8-52)+10(2)=220+20=240$$

$$a=\frac{-300}{60}=-5,\qquad b=\frac{360}{60}=6,\qquad c=\frac{240}{60}=4$$

**Resultado:**

$$(a,b,c)=(-5,\,6,\,4)$$

**Comprobación:** $5(6)-5(4)=10$ ✓; $-5-8=-13$ ✓; $20+12-24=8$ ✓

---

## 55)

$$\begin{cases}x-z=2\\ -4x+6y=-10\\ -6x+5y-z=-21\end{cases}$$

$$D=\begin{vmatrix}1&0&-1\\-4&6&0\\-6&5&-1\end{vmatrix}=1(-6-0)-0+(-1)(-20+36)=-6-16=-22$$

$$D_x=\begin{vmatrix}2&0&-1\\-10&6&0\\-21&5&-1\end{vmatrix}=2(-6)-0+(-1)(-50+126)=-12-76=-88$$

$$D_y=\begin{vmatrix}1&2&-1\\-4&-10&0\\-6&-21&-1\end{vmatrix}=1(10)-2(4)+(-1)(84-60)=10-8-24=-22$$

$$D_z=\begin{vmatrix}1&0&2\\-4&6&-10\\-6&5&-21\end{vmatrix}=1(-126+50)-0+2(-20+36)=-76+32=-44$$

$$x=\frac{-88}{-22}=4,\qquad y=\frac{-22}{-22}=1,\qquad z=\frac{-44}{-22}=2$$

**Resultado:**

$$(x,y,z)=(4,\,1,\,2)$$

**Comprobación:** $4-2=2$ ✓; $-16+6=-10$ ✓; $-24+5-2=-21$ ✓

---

## 56)

$$\begin{cases}4x-6y+z=-3\\ 2x=-6\\ 3x-4y-2z=5\end{cases}$$

$$D=\begin{vmatrix}4&-6&1\\2&0&0\\3&-4&-2\end{vmatrix}=-2\begin{vmatrix}-6&1\\-4&-2\end{vmatrix}=-2(12+4)=-32$$

$$D_x=\begin{vmatrix}-3&-6&1\\-6&0&0\\5&-4&-2\end{vmatrix}=6\begin{vmatrix}-6&1\\-4&-2\end{vmatrix}=6(16)=96$$

$$D_y=\begin{vmatrix}4&-3&1\\2&-6&0\\3&5&-2\end{vmatrix}=4(12)+3(-4)+1(10+18)=48-12+28=64$$

$$D_z=\begin{vmatrix}4&-6&-3\\2&0&-6\\3&-4&5\end{vmatrix}=4(-24)+6(10+18)-3(-8)=-96+168+24=96$$

$$x=\frac{96}{-32}=-3,\qquad y=\frac{64}{-32}=-2,\qquad z=\frac{96}{-32}=-3$$

**Resultado:**

$$(x,y,z)=(-3,\,-2,\,-3)$$

**Comprobación:** $-12+12-3=-3$ ✓; $-9+8+6=5$ ✓

---

## 57)

$$\begin{cases}-x+2y-5z=26\\ -x-4y+z=-16\\ -y+z=-7\end{cases}$$

$$D=\begin{vmatrix}-1&2&-5\\-1&-4&1\\0&-1&1\end{vmatrix}=-1(-4+1)-2(-1-0)+(-5)(1-0)=3+2-5=0$$

Como $D=0$, no hay solución única. Restando la 1.ª y la 2.ª ecuación: $6y-6z=42 \Rightarrow y-z=7$, que es equivalente a la 3.ª ecuación ($-y+z=-7$). La 3.ª es combinación de las otras dos: el sistema es **dependiente**.

Con $z=y-7$ en la 1.ª: $-x+2y-5(y-7)=26 \Rightarrow -x-3y+35=26 \Rightarrow x=9-3y$.

**Resultado:** infinitas soluciones, con $t\in\mathbb{R}$:

$$x=9-3t,\; y=t,\; z=t-7$$

**Comprobación (2.ª ecuación):** $-(9-3t)-4t+(t-7)=-16$ ✓

---

## 58)

$$\begin{cases}-3x-5y-2z=11\\ -4z=-12\\ 5x-y+z=17\end{cases}$$

$$D=\begin{vmatrix}-3&-5&-2\\0&0&-4\\5&-1&1\end{vmatrix}=4\begin{vmatrix}-3&-5\\5&-1\end{vmatrix}=4(3+25)=112$$

$$D_x=\begin{vmatrix}11&-5&-2\\-12&0&-4\\17&-1&1\end{vmatrix}=11(-4)+5(-12+68)-2(12)=-44+280-24=212$$

$$D_y=\begin{vmatrix}-3&11&-2\\0&-12&-4\\5&17&1\end{vmatrix}=-3(-12+68)-11(0+20)-2(0+60)=-168-220-120=-508$$

$$D_z=\begin{vmatrix}-3&-5&11\\0&0&-12\\5&-1&17\end{vmatrix}=12\begin{vmatrix}-3&-5\\5&-1\end{vmatrix}=12(28)=336$$

$$x=\frac{212}{112}=\frac{53}{28},\qquad y=\frac{-508}{112}=-\frac{127}{28},\qquad z=\frac{336}{112}=3$$

**Resultado:**

$$(x,y,z)=\left(\tfrac{53}{28},\,-\tfrac{127}{28},\,3\right)$$

**Comprobación:** $z=3$ ✓ (de $-4z=-12$); $5\cdot\tfrac{53}{28}+\tfrac{127}{28}+3=\tfrac{265+127+84}{28}=\tfrac{476}{28}=17$ ✓

---

## 59)

$$\begin{cases}-6r+s-3t=-2\\ 3r-t=-15\\ 6r-5s=-8\end{cases}$$

Orden de variables: $(r,s,t)$.

$$D=\begin{vmatrix}-6&1&-3\\3&0&-1\\6&-5&0\end{vmatrix}=-6(0-5)-1(0+6)-3(-15-0)=30-6+45=69$$

$$D_r=\begin{vmatrix}-2&1&-3\\-15&0&-1\\-8&-5&0\end{vmatrix}=-2(-5)-1(0-8)-3(75-0)=10+8-225=-207$$

$$D_s=\begin{vmatrix}-6&-2&-3\\3&-15&-1\\6&-8&0\end{vmatrix}=-6(0-8)+2(0+6)-3(-24+90)=48+12-198=-138$$

$$D_t=\begin{vmatrix}-6&1&-2\\3&0&-15\\6&-5&-8\end{vmatrix}=-6(0-75)-1(-24+90)-2(-15-0)=450-66+30=414$$

$$r=\frac{-207}{69}=-3,\qquad s=\frac{-138}{69}=-2,\qquad t=\frac{414}{69}=6$$

**Resultado:**

$$(r,s,t)=(-3,\,-2,\,6)$$

**Comprobación:** $18-2-18=-2$ ✓; $-9-6=-15$ ✓; $-18+10=-8$ ✓

---

## 60)

$$\begin{cases}5a+4b=-16\\ 2a+4b+4c=-24\\ 6a+c=-2\end{cases}$$

$$D=\begin{vmatrix}5&4&0\\2&4&4\\6&0&1\end{vmatrix}=5(4-0)-4(2-24)+0=20+88=108$$

$$D_a=\begin{vmatrix}-16&4&0\\-24&4&4\\-2&0&1\end{vmatrix}=-16(4)-4(-24+8)+0=-64+64=0$$

$$D_b=\begin{vmatrix}5&-16&0\\2&-24&4\\6&-2&1\end{vmatrix}=5(-24+8)+16(2-24)+0=-80-352=-432$$

$$D_c=\begin{vmatrix}5&4&-16\\2&4&-24\\6&0&-2\end{vmatrix}=5(-8-0)-4(-4+144)-16(0-24)=-40-560+384=-216$$

$$a=\frac{0}{108}=0,\qquad b=\frac{-432}{108}=-4,\qquad c=\frac{-216}{108}=-2$$

**Resultado:**

$$(a,b,c)=(0,\,-4,\,-2)$$

**Comprobación:** $-16=-16$ ✓; $-16-8=-24$ ✓; $-2=-2$ ✓

---

# Parte 2: Ecuaciones matriciales

## 61)

$$\begin{pmatrix}0&0\\5&-5\end{pmatrix}X-\begin{pmatrix}6\\2\end{pmatrix}=\begin{pmatrix}-6\\8\end{pmatrix}$$

**Paso 1.** Despejar el término con $X$:

$$\begin{pmatrix}0&0\\5&-5\end{pmatrix}X=\begin{pmatrix}-6+6\\8+2\end{pmatrix}=\begin{pmatrix}0\\10\end{pmatrix}$$

**Paso 2.** La matriz es singular ($\det=0\cdot(-5)-0\cdot5=0$), así que **no tiene inversa**. Con $X=\begin{pmatrix}x_1\\x_2\end{pmatrix}$:

- Fila 1: $0=0$ (siempre se cumple).
- Fila 2: $5x_1-5x_2=10 \Rightarrow x_1=x_2+2$.

**Resultado:** infinitas soluciones, con $t\in\mathbb{R}$:

$$X=\begin{pmatrix}t+2\\t\end{pmatrix}$$

---

## 62)

$$\begin{pmatrix}10&5\\2&0\end{pmatrix}Z+\begin{pmatrix}-1&1\\-2&-7\end{pmatrix}=\begin{pmatrix}29&16\\14&-7\end{pmatrix}$$

**Paso 1.**

$$AZ=\begin{pmatrix}29&16\\14&-7\end{pmatrix}-\begin{pmatrix}-1&1\\-2&-7\end{pmatrix}=\begin{pmatrix}30&15\\16&0\end{pmatrix}$$

**Paso 2.** $\det A=10\cdot0-5\cdot2=-10$, por lo tanto

$$A^{-1}=\frac{1}{-10}\begin{pmatrix}0&-5\\-2&10\end{pmatrix}=\begin{pmatrix}0&\tfrac12\\ \tfrac15&-1\end{pmatrix}$$

**Paso 3.**

$$Z=A^{-1}\begin{pmatrix}30&15\\16&0\end{pmatrix}=\begin{pmatrix}8&0\\6-16&3\end{pmatrix}=\begin{pmatrix}8&0\\-10&3\end{pmatrix}$$

**Resultado:**

$$Z=\begin{pmatrix}8&0\\-10&3\end{pmatrix}$$

---

## 63)

$$\begin{pmatrix}6\\0\end{pmatrix}=\begin{pmatrix}-3&-2\\7&8\end{pmatrix}C+\begin{pmatrix}5\\-11\end{pmatrix}$$

**Paso 1.**

$$AC=\begin{pmatrix}6-5\\0+11\end{pmatrix}=\begin{pmatrix}1\\11\end{pmatrix}$$

**Paso 2.** $\det A=(-3)(8)-(-2)(7)=-24+14=-10$

$$A^{-1}=\frac{1}{-10}\begin{pmatrix}8&2\\-7&-3\end{pmatrix}$$

**Paso 3.**

$$C=\frac{1}{-10}\begin{pmatrix}8+22\\-7-33\end{pmatrix}=\frac{1}{-10}\begin{pmatrix}30\\-40\end{pmatrix}=\begin{pmatrix}-3\\4\end{pmatrix}$$

**Resultado:**

$$C=\begin{pmatrix}-3\\4\end{pmatrix}$$

---

## 64)

$$\begin{pmatrix}6&-37\\-4&-47\end{pmatrix}=\begin{pmatrix}11&-2\\5&-2\end{pmatrix}-\begin{pmatrix}-2&3\\-3&3\end{pmatrix}Y$$

**Paso 1.** Pasar el término con $Y$ al lado izquierdo y la matriz del lado izquierdo al derecho:

$$\begin{pmatrix}-2&3\\-3&3\end{pmatrix}Y=\begin{pmatrix}11&-2\\5&-2\end{pmatrix}-\begin{pmatrix}6&-37\\-4&-47\end{pmatrix}=\begin{pmatrix}5&35\\9&45\end{pmatrix}$$

**Paso 2.** $\det B=(-2)(3)-(3)(-3)=-6+9=3$

$$B^{-1}=\frac13\begin{pmatrix}3&-3\\3&-2\end{pmatrix}$$

**Paso 3.**

$$Y=B^{-1}\begin{pmatrix}5&35\\9&45\end{pmatrix}=\frac13\begin{pmatrix}3(5)-3(9)&3(35)-3(45)\\3(5)-2(9)&3(35)-2(45)\end{pmatrix}=\frac13\begin{pmatrix}-12&-30\\-3&15\end{pmatrix}=\begin{pmatrix}-4&-10\\-1&5\end{pmatrix}$$

**Resultado:**

$$Y=\begin{pmatrix}-4&-10\\-1&5\end{pmatrix}$$

**Comprobación:**

$$
BY=\begin{pmatrix}8-3 & 20+15 \\ 12-3 & 30+15\end{pmatrix}=\begin{pmatrix}5 & 35 \\ 9 & 45\end{pmatrix}
$$

✓

---

## 65)

$$\begin{pmatrix}-23&-5\\31&-5\end{pmatrix}=\begin{pmatrix}-2&5\\2&-6\end{pmatrix}C-\begin{pmatrix}-3&-2\\3&9\end{pmatrix}$$

**Paso 1.** Sumar la matriz restada a ambos lados:

$$AC=\begin{pmatrix}-23&-5\\31&-5\end{pmatrix}+\begin{pmatrix}-3&-2\\3&9\end{pmatrix}=\begin{pmatrix}-26&-7\\34&4\end{pmatrix}$$

**Paso 2.** $\det A=(-2)(-6)-(5)(2)=12-10=2$

$$A^{-1}=\frac12\begin{pmatrix}-6&-5\\-2&-2\end{pmatrix}$$

**Paso 3.**

$$C=\frac12\begin{pmatrix}156-170&42-20\\52-68&14-8\end{pmatrix}=\frac12\begin{pmatrix}-14&22\\-16&6\end{pmatrix}=\begin{pmatrix}-7&11\\-8&3\end{pmatrix}$$

**Resultado:**

$$C=\begin{pmatrix}-7&11\\-8&3\end{pmatrix}$$

---

## 66)

$$\begin{pmatrix}11&9\\4&-8\end{pmatrix}+\begin{pmatrix}2&6\\-1&-1\end{pmatrix}X=\begin{pmatrix}1&-13\\7&-5\end{pmatrix}$$

**Paso 1.**

$$AX=\begin{pmatrix}1-11&-13-9\\7-4&-5+8\end{pmatrix}=\begin{pmatrix}-10&-22\\3&3\end{pmatrix}$$

**Paso 2.** $\det A=(2)(-1)-(6)(-1)=-2+6=4$

$$A^{-1}=\frac14\begin{pmatrix}-1&-6\\1&2\end{pmatrix}$$

**Paso 3.**

$$X=\frac14\begin{pmatrix}10-18&22-18\\-10+6&-22+6\end{pmatrix}=\frac14\begin{pmatrix}-8&4\\-4&-16\end{pmatrix}=\begin{pmatrix}-2&1\\-1&-4\end{pmatrix}$$

**Resultado:**

$$X=\begin{pmatrix}-2&1\\-1&-4\end{pmatrix}$$

---

## 67)

$$\begin{pmatrix}-25\\-9\end{pmatrix}=\begin{pmatrix}-2\\10\end{pmatrix}+\begin{pmatrix}-4&-11\\-2&-7\end{pmatrix}Y$$

**Paso 1.**

$$BY=\begin{pmatrix}-25+2\\-9-10\end{pmatrix}=\begin{pmatrix}-23\\-19\end{pmatrix}$$

**Paso 2.** $\det B=(-4)(-7)-(-11)(-2)=28-22=6$

$$B^{-1}=\frac16\begin{pmatrix}-7&11\\2&-4\end{pmatrix}$$

**Paso 3.**

$$Y=\frac16\begin{pmatrix}161-209\\-46+76\end{pmatrix}=\frac16\begin{pmatrix}-48\\30\end{pmatrix}=\begin{pmatrix}-8\\5\end{pmatrix}$$

**Resultado:**

$$Y=\begin{pmatrix}-8\\5\end{pmatrix}$$

---

## 68)

$$\begin{pmatrix}0\\-4\end{pmatrix}-\begin{pmatrix}3&2\\1&3\end{pmatrix}X=\begin{pmatrix}9\\6\end{pmatrix}$$

**Paso 1.**

$$AX=\begin{pmatrix}0-9\\-4-6\end{pmatrix}=\begin{pmatrix}-9\\-10\end{pmatrix}$$

**Paso 2.** $\det A=(3)(3)-(2)(1)=7$

$$A^{-1}=\frac17\begin{pmatrix}3&-2\\-1&3\end{pmatrix}$$

**Paso 3.**

$$X=\frac17\begin{pmatrix}-27+20\\9-30\end{pmatrix}=\frac17\begin{pmatrix}-7\\-21\end{pmatrix}=\begin{pmatrix}-1\\-3\end{pmatrix}$$

**Resultado:**

$$X=\begin{pmatrix}-1\\-3\end{pmatrix}$$

---

# Tabla de resultados

| # | Resultado |
|---|-----------|
| 53 | Infinitas soluciones: `(x, y, z) = (1, t, t − 3)`, con t ∈ ℝ |
| 54 | `(a, b, c) = (−5, 6, 4)` |
| 55 | `(x, y, z) = (4, 1, 2)` |
| 56 | `(x, y, z) = (−3, −2, −3)` |
| 57 | Infinitas soluciones: `(x, y, z) = (9 − 3t, t, t − 7)`, con t ∈ ℝ |
| 58 | `(x, y, z) = (53/28, −127/28, 3)` |
| 59 | `(r, s, t) = (−3, −2, 6)` |
| 60 | `(a, b, c) = (0, −4, −2)` |
| 61 | Infinitas soluciones: `X = [t + 2 ; t]` (matriz columna), con t ∈ ℝ |
| 62 | `Z = [8 0 ; −10 3]` (fila 1: 8, 0; fila 2: −10, 3) |
| 63 | `C = [−3 ; 4]` (matriz columna) |
| 64 | `Y = [−4 −10 ; −1 5]` (fila 1: −4, −10; fila 2: −1, 5) |
| 65 | `C = [−7 11 ; −8 3]` (fila 1: −7, 11; fila 2: −8, 3) |
| 66 | `X = [−2 1 ; −1 −4]` (fila 1: −2, 1; fila 2: −1, −4) |
| 67 | `Y = [−8 ; 5]` (matriz columna) |
| 68 | `X = [−1 ; −3]` (matriz columna) |
