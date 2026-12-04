
contenidoEntrada = `

<section>

<h2>MATRICES III: SISTEMAS DE ECUACIONES LINEALES</h2>

<h3>1. ¿Qué es un sistema de ecuaciones lineales?</h3>

<p>Un sistema de ecuaciones lineales es un conjunto de dos o más ecuaciones que contienen variables relacionadas entre sí. El objetivo es encontrar los valores de las variables que satisfacen todas las ecuaciones al mismo tiempo.</p>

<p><strong>Ejemplo:</strong></p>

<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>La solución es x = 3, y = 2, porque ambos valores cumplen las dos ecuaciones.</p>

<h3>2. Representación matricial de un sistema</h3>

<p>Un sistema de ecuaciones lineales puede representarse mediante una ecuación matricial de la forma AX = B, donde:</p>

<ul>
<li><strong>A:</strong> Matriz de coeficientes de las variables.</li>
<li><strong>X:</strong> Matriz columna de las incógnitas.</li>
<li><strong>B:</strong> Matriz columna de los términos independientes.</li>
</ul>

<p><strong>Ejemplo:</strong></p>

<p>Sistema:</p>
<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>Representación:</p>

<p>A = [[1, 1], [2, 1]]</p>
<p>X = [[x], [y]]</p>
<p>B = [[5], [8]]</p>

<p>Por lo tanto, AX = B.</p>

<h3>3. Matriz aumentada o expandida</h3>

<p>La matriz aumentada es una representación de un sistema de ecuaciones que combina la matriz de coeficientes con la columna de términos independientes.</p>

<p>Se representa colocando una línea vertical entre ambas partes.</p>

<p><strong>Ejemplo:</strong></p>

<p>Sistema:</p>
<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>Matriz aumentada:</p>

<p>[1  1 | 5]</p>
<p>[2  1 | 8]</p>

<p>Esta representación facilita la aplicación de operaciones elementales entre filas para encontrar las soluciones.</p>

<h3>4. Operaciones elementales por filas</h3>

<p>Son transformaciones que se pueden realizar en las filas de una matriz sin cambiar el conjunto de soluciones del sistema equivalente.</p>

<ul>
<li><strong>Intercambio de filas:</strong> Cambiar de posición dos filas.</li>
<li><strong>Multiplicación de una fila:</strong> Multiplicar todos los elementos de una fila por un número diferente de cero.</li>
<li><strong>Suma de filas:</strong> Sumar a una fila un múltiplo de otra fila.</li>
</ul>

<h3>5. Método de eliminación de Gauss</h3>

<p>El método de Gauss es un procedimiento que permite resolver sistemas de ecuaciones mediante operaciones elementales por filas. Su objetivo es transformar la matriz aumentada en una matriz escalonada y después encontrar las incógnitas mediante sustitución hacia atrás.</p>

<p><strong>Ejemplo:</strong></p>

<p>Sistema original:</p>
<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>Matriz aumentada inicial:</p>
<p>[1  1 | 5]</p>
<p>[2  1 | 8]</p>

<p>Primer paso: Multiplicamos la primera fila por -2 y la sumamos a la segunda fila.</p>

<p>F2 = F2 - 2F1</p>

<p>Obtenemos:</p>
<p>[1  1 | 5]</p>
<p>[0 -1 |-2]</p>

<p>Segundo paso: De la segunda fila obtenemos:</p>
<p>-y = -2</p>
<p>y = 2</p>

<p>Tercer paso: Sustituimos el valor de y en la primera ecuación:</p>
<p>x + 2 = 5</p>
<p>x = 3</p>

<p><strong>Solución:</strong> x = 3, y = 2.</p>

<h3>6. Método de Gauss-Jordan</h3>

<p>El método de Gauss-Jordan es una técnica que transforma la matriz aumentada hasta obtener su forma escalonada reducida. A diferencia del método de Gauss, busca obtener unos en las posiciones principales y ceros tanto debajo como encima de esos unos.</p>

<p><strong>Ejemplo:</strong></p>

<p>Utilizamos el mismo sistema:</p>
<p>x + y = 5</p>
<p>2x + y = 8</p>

<p>Matriz aumentada:</p>
<p>[1  1 | 5]</p>
<p>[2  1 | 8]</p>

<p>Primer paso: F2 = F2 - 2F1.</p>

<p>[1  1 | 5]</p>
<p>[0 -1 |-2]</p>

<p>Segundo paso: Multiplicamos la segunda fila por -1.</p>

<p>[1 1 | 5]</p>
<p>[0 1 | 2]</p>

<p>Tercer paso: Eliminamos el valor que está encima del segundo pivote. Realizamos F1 = F1 - F2.</p>

<p>[1 0 | 3]</p>
<p>[0 1 | 2]</p>

<p><strong>Solución:</strong></p>
<p>x = 3</p>
<p>y = 2</p>

<p>La matriz final permite identificar directamente el valor de cada incógnita.</p>

<h3>7. Diferencias entre Gauss y Gauss-Jordan</h3>

<ul>
<li><strong>Gauss:</strong> Transforma la matriz en una forma escalonada y utiliza sustitución hacia atrás para encontrar las incógnitas.</li>
<li><strong>Gauss-Jordan:</strong> Continúa el procedimiento hasta obtener una forma escalonada reducida, donde las soluciones pueden leerse directamente.</li>
</ul>

<h3>Conclusión</h3>

<p>Los sistemas de ecuaciones lineales permiten resolver problemas con varias incógnitas. Los métodos de Gauss y Gauss-Jordan facilitan su resolución mediante operaciones matriciales organizadas y sistemáticas.</p>

</section>

`;
