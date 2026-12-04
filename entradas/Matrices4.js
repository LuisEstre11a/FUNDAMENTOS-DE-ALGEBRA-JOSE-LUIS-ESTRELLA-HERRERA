
contenidoEntrada = `

<section>

<h2>MATRICES IV: MÉTODOS AVANZADOS Y ECUACIONES</h2>

<h3>1. Matriz inversa de orden n × n</h3>

<p>La matriz inversa es una matriz que, al multiplicarse por la matriz original, produce la matriz identidad. Para matrices de orden superior a 2 × 2 se puede utilizar el método de la matriz adjunta o el método de Gauss-Jordan.</p>

<p>Para calcular la inversa mediante la matriz adjunta se utiliza la fórmula:</p>

<p>A<sup>-1</sup> = (1 / det(A)) × adj(A)</p>

<p>Donde:</p>

<ul>
<li><strong>det(A):</strong> Es el determinante de la matriz original.</li>
<li><strong>adj(A):</strong> Es la matriz adjunta, que se obtiene calculando los cofactores y después realizando su transpuesta.</li>
</ul>

<p>Para que una matriz tenga inversa, su determinante debe ser diferente de cero.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2, 0], [0, 1, 0], [0, 0, 1]]</p>

<p>Su determinante es:</p>
<p>det(A) = 1</p>

<p>La matriz adjunta es:</p>
<p>adj(A) = [[1, -2, 0], [0, 1, 0], [0, 0, 1]]</p>

<p>Por lo tanto:</p>

<p>A<sup>-1</sup> = [[1, -2, 0], [0, 1, 0], [0, 0, 1]]</p>

<h3>2. Regla de Cramer</h3>

<p>La regla de Cramer es un método para resolver sistemas de ecuaciones lineales cuadrados mediante determinantes. Se utiliza cuando el determinante de la matriz de coeficientes es diferente de cero.</p>

<p>Para un sistema de dos incógnitas:</p>

<p>a₁x + b₁y = c₁</p>
<p>a₂x + b₂y = c₂</p>

<p>Primero se calcula el determinante principal D:</p>

<p>D = |a₁ b₁; a₂ b₂|</p>

<p>Después se calculan los determinantes Dx y Dy, sustituyendo respectivamente la columna de los coeficientes de cada variable por la columna de resultados independientes.</p>

<p>Finalmente:</p>

<p>x = Dx / D</p>
<p>y = Dy / D</p>

<p><strong>Ejemplo:</strong></p>

<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>Determinante principal:</p>
<p>D = (1 × 1) - (1 × 2) = -1</p>

<p>Determinante de x:</p>
<p>Dx = (5 × 1) - (1 × 8) = -3</p>

<p>Determinante de y:</p>
<p>Dy = (1 × 8) - (5 × 2) = -2</p>

<p>Calculamos:</p>
<p>x = -3 / -1 = 3</p>
<p>y = -2 / -1 = 2</p>

<p><strong>Solución:</strong> x = 3, y = 2.</p>

<p>Para sistemas de n incógnitas, la regla se generaliza sustituyendo la columna correspondiente a cada variable en la matriz de coeficientes.</p>

<h3>3. Ecuaciones cuadráticas</h3>

<p>Una ecuación cuadrática es una ecuación algebraica de segundo grado, es decir, la incógnita está elevada al cuadrado como máximo.</p>

<p>Su forma general es:</p>

<p>ax² + bx + c = 0</p>

<p>Donde:</p>

<ul>
<li><strong>a:</strong> Coeficiente del término cuadrático y debe ser diferente de cero.</li>
<li><strong>b:</strong> Coeficiente del término lineal.</li>
<li><strong>c:</strong> Término independiente.</li>
</ul>

<p>Existen diferentes métodos para resolver ecuaciones cuadráticas, como la factorización, la extracción de raíz cuadrada, completar el cuadrado y la fórmula general.</p>

<h4>Fórmula general</h4>

<p>La fórmula general permite encontrar las soluciones de cualquier ecuación cuadrática con coeficientes reales, considerando también las posibles soluciones complejas.</p>

<p>x = (-b ± √(b² - 4ac)) / 2a</p>

<p>La expresión dentro de la raíz se llama discriminante:</p>

<p>Δ = b² - 4ac</p>

<p>El discriminante permite conocer el tipo de soluciones:</p>

<ul>
<li><strong>Δ mayor que cero:</strong> Existen dos soluciones reales diferentes.</li>
<li><strong>Δ igual a cero:</strong> Existe una solución real doble.</li>
<li><strong>Δ menor que cero:</strong> Existen dos soluciones complejas conjugadas y no hay soluciones reales.</li>
</ul>

<p><strong>Ejemplo:</strong></p>

<p>x² - 5x + 6 = 0</p>

<p>Identificamos los coeficientes:</p>
<p>a = 1, b = -5, c = 6.</p>

<p>Calculamos el discriminante:</p>
<p>Δ = (-5)² - 4(1)(6)</p>
<p>Δ = 25 - 24 = 1</p>

<p>Sustituimos en la fórmula general:</p>
<p>x = (5 ± √1) / 2</p>

<p>Obtenemos dos soluciones:</p>
<p>x₁ = (5 + 1) / 2 = 3</p>
<p>x₂ = (5 - 1) / 2 = 2</p>

<p><strong>Resultado:</strong> x = 3 y x = 2.</p>

<h3>4. Ecuaciones matriciales</h3>

<p>Las ecuaciones matriciales son expresiones algebraicas en las que las incógnitas son matrices o vectores. Para resolverlas se utilizan las operaciones matriciales y las propiedades de la matriz inversa.</p>

<h4>Ecuación matricial de la forma AX = B</h4>

<p>Cuando se tiene una ecuación de la forma AX = B y la matriz A es cuadrada e invertible, se puede multiplicar ambos lados por A inversa para despejar X.</p>

<p>X = A<sup>-1</sup>B</p>

<p><strong>Ejemplo:</strong></p>

<p>Se tiene:</p>

<p>A = [[2, 0], [0, 3]]</p>
<p>B = [[4], [9]]</p>

<p>La inversa de A es:</p>
<p>A<sup>-1</sup> = [[1/2, 0], [0, 1/3]]</p>

<p>Multiplicamos:</p>

<p>X = [[1/2, 0], [0, 1/3]] × [[4], [9]]</p>

<p>Obtenemos:</p>
<p>X = [[2], [3]]</p>

<p>Por lo tanto, la solución es:</p>
<p>x = 2, y = 3.</p>

<h4>Importancia de las ecuaciones matriciales</h4>

<p>Permiten representar y resolver problemas que involucran varias cantidades relacionadas entre sí. Se utilizan en áreas como ingeniería, informática, economía y física.</p>

<h3>Conclusión</h3>

<p>Los métodos avanzados de matrices permiten resolver problemas de mayor complejidad. La matriz inversa y la regla de Cramer son herramientas para solucionar sistemas lineales, mientras que las ecuaciones cuadráticas y matriciales amplían los conocimientos necesarios para trabajar con diferentes expresiones algebraicas.</p>

</section>

`;
