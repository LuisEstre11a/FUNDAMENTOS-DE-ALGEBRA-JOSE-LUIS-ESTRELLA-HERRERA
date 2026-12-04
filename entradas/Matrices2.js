
contenidoEntrada = `

<section>

<h2>MATRICES II: DETERMINANTES Y COFACTORES</h2>

<h3>1. ¿Qué es un determinante?</h3>

<p>El determinante es un número real que se obtiene a partir de los elementos de una matriz cuadrada. Se representa como det(A) o |A|.</p>

<p>Su valor permite conocer propiedades importantes de una matriz, como determinar si es invertible. Si el determinante es cero, la matriz no tiene inversa.</p>

<h3>2. Determinante de una matriz 2 × 2</h3>

<p>Para calcular el determinante de una matriz de segundo orden, se multiplica el elemento de la diagonal principal y se le resta el producto de los elementos de la diagonal secundaria.</p>

<p>Para una matriz:</p>

<p>A = [[a, b], [c, d]]</p>

<p>La fórmula es:</p>

<p>det(A) = ad - bc</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[4, 2], [3, 5]]</p>

<p>det(A) = (4 × 5) - (2 × 3)</p>
<p>det(A) = 20 - 6</p>

<p><strong>Resultado: det(A) = 14</strong></p>

<h3>3. Determinante de una matriz 3 × 3: Regla de Sarrus</h3>

<p>La regla de Sarrus es un procedimiento utilizado para calcular determinantes de matrices de tercer orden. Consiste en sumar los productos de las diagonales descendentes y restar los productos de las diagonales ascendentes.</p>

<p>Para una matriz:</p>

<p>A = [[a, b, c], [d, e, f], [g, h, i]]</p>

<p>La fórmula es:</p>

<p>det(A) = aei + bfg + cdh - ceg - bdi - afh</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]</p>

<p>Diagonales descendentes:</p>
<p>(1 × 4 × 6) + (2 × 5 × 1) + (3 × 0 × 0)</p>
<p>= 24 + 10 + 0 = 34</p>

<p>Diagonales ascendentes:</p>
<p>(3 × 4 × 1) + (2 × 0 × 6) + (1 × 5 × 0)</p>
<p>= 12 + 0 + 0 = 12</p>

<p>det(A) = 34 - 12</p>

<p><strong>Resultado: det(A) = 22</strong></p>

<p><strong>Importante:</strong> La regla de Sarrus solamente se utiliza directamente en matrices de orden 3 × 3, no en matrices de orden superior.</p>

<h3>4. Menores de una matriz</h3>

<p>El menor de un elemento de una matriz cuadrada se obtiene eliminando la fila y la columna donde se encuentra dicho elemento y calculando el determinante de la matriz restante.</p>

<p>Se representa como M<sub>ij</sub>, donde i indica la fila y j la columna del elemento.</p>

<h3>5. Cofactores</h3>

<p>El cofactor es el menor de un elemento multiplicado por un signo que depende de su posición dentro de la matriz.</p>

<p>Su fórmula es:</p>

<p>C<sub>ij</sub> = (-1)<sup>i+j</sup> × M<sub>ij</sub></p>

<p>Los signos de los cofactores siguen este patrón:</p>

<p>[[+, -, +], [-, +, -], [+, -, +]]</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]</p>

<p>Para obtener el cofactor C<sub>11</sub>, eliminamos la primera fila y la primera columna:</p>

<p>M<sub>11</sub> = |4 5; 0 6|</p>

<p>M<sub>11</sub> = (4 × 6) - (5 × 0) = 24</p>

<p>C<sub>11</sub> = (-1)<sup>1+1</sup> × 24 = 24</p>

<h3>6. Expansión por cofactores para matrices de orden n × n</h3>

<p>La expansión por cofactores permite calcular el determinante de matrices cuadradas de cualquier orden. Se elige una fila o una columna y se multiplica cada elemento por su cofactor correspondiente. Después se suman los resultados.</p>

<p>Si se utiliza la primera fila, la fórmula es:</p>

<p>det(A) = a<sub>11</sub>C<sub>11</sub> + a<sub>12</sub>C<sub>12</sub> + ... + a<sub>1n</sub>C<sub>1n</sub></p>

<p><strong>Ejemplo:</strong></p>

<p>Para la matriz A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]], expandimos por la primera fila:</p>

<p>det(A) = 1(24) + 2(-5) + 3(-4)</p>

<p>det(A) = 24 - 10 - 12</p>

<p><strong>Resultado: det(A) = 2</strong></p>

<h3>Conclusión</h3>

<p>Los determinantes son herramientas fundamentales del álgebra lineal. Permiten identificar si una matriz tiene inversa y sirven para resolver sistemas de ecuaciones mediante métodos como la regla de Cramer.</p>

</section>

`;
