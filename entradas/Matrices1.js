
contenidoEntrada = `

<section>

<h2>MATRICES I: CONCEPTOS Y OPERACIONES BÁSICAS</h2>

<h3>1. ¿Qué es una matriz?</h3>

<p>Una matriz es un arreglo rectangular de números, símbolos o expresiones matemáticas organizados en filas y columnas. Se representa mediante letras mayúsculas, como A, B o C, y sus elementos se escriben entre paréntesis o corchetes.</p>

<p>El orden de una matriz se expresa como m × n, donde m representa el número de filas y n el número de columnas.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2, 3], [4, 5, 6]]</p>

<p>Esta matriz tiene 2 filas y 3 columnas, por lo tanto, es de orden 2 × 3.</p>

<h3>2. Tipos de matrices</h3>

<ul>
<li><strong>Matriz fila:</strong> Tiene una sola fila.</li>
<li><strong>Matriz columna:</strong> Tiene una sola columna.</li>
<li><strong>Matriz rectangular:</strong> Tiene diferente cantidad de filas y columnas.</li>
<li><strong>Matriz cuadrada:</strong> Tiene el mismo número de filas y columnas.</li>
<li><strong>Matriz nula:</strong> Todos sus elementos son cero.</li>
<li><strong>Matriz diagonal:</strong> Es cuadrada y todos los elementos fuera de su diagonal principal son cero.</li>
<li><strong>Matriz identidad:</strong> Es una matriz cuadrada con unos en la diagonal principal y ceros en las demás posiciones.</li>
<li><strong>Matriz triangular superior:</strong> Todos los elementos debajo de la diagonal principal son cero.</li>
<li><strong>Matriz triangular inferior:</strong> Todos los elementos encima de la diagonal principal son cero.</li>
<li><strong>Matriz simétrica:</strong> Es igual a su transpuesta.</li>
</ul>

<p><strong>Ejemplo de matriz identidad:</strong></p>

<p>I = [[1, 0], [0, 1]]</p>

<h3>3. Suma de matrices</h3>

<p>La suma de matrices consiste en sumar los elementos que ocupan la misma posición en dos matrices. Para realizar esta operación, ambas matrices deben tener el mismo orden.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2], [3, 4]]</p>
<p>B = [[5, 6], [7, 8]]</p>

<p>A + B = [[1+5, 2+6], [3+7, 4+8]]</p>

<p><strong>Resultado:</strong></p>
<p>A + B = [[6, 8], [10, 12]]</p>

<h3>4. Resta de matrices</h3>

<p>La resta se realiza restando los elementos que ocupan la misma posición. Al igual que en la suma, las matrices deben tener las mismas dimensiones.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[8, 6], [5, 9]]</p>
<p>B = [[3, 2], [1, 4]]</p>

<p>A - B = [[8-3, 6-2], [5-1, 9-4]]</p>

<p><strong>Resultado:</strong></p>
<p>A - B = [[5, 4], [4, 5]]</p>

<h3>5. Multiplicación por un escalar</h3>

<p>Consiste en multiplicar cada elemento de una matriz por un número real llamado escalar. El resultado conserva las mismas dimensiones de la matriz original.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2], [3, 4]]</p>
<p>k = 3</p>

<p>3A = [[3(1), 3(2)], [3(3), 3(4)]]</p>

<p><strong>Resultado:</strong></p>
<p>3A = [[3, 6], [9, 12]]</p>

<h3>6. Multiplicación de matrices</h3>

<p>La multiplicación matricial se realiza multiplicando las filas de la primera matriz por las columnas de la segunda y sumando los productos correspondientes.</p>

<p>Para que la operación sea posible, el número de columnas de la primera matriz debe ser igual al número de filas de la segunda.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2], [3, 4]]</p>
<p>B = [[5, 6], [7, 8]]</p>

<p>El primer elemento del resultado se obtiene así:</p>
<p>(1 × 5) + (2 × 7) = 19</p>

<p>Realizando las demás multiplicaciones:</p>
<p>AB = [[19, 22], [43, 50]]</p>

<p><strong>Importante:</strong> La multiplicación de matrices generalmente no es conmutativa. Esto significa que AB no necesariamente es igual a BA.</p>

<h3>7. Matriz transpuesta</h3>

<p>La transpuesta de una matriz se obtiene intercambiando sus filas por columnas. Se representa con el símbolo A<sup>T</sup>.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[1, 2, 3], [4, 5, 6]]</p>

<p>Al intercambiar filas y columnas:</p>

<p>A<sup>T</sup> = [[1, 4], [2, 5], [3, 6]]</p>

<p>Una matriz de orden 2 × 3 se convierte en una de orden 3 × 2.</p>

<h3>8. Matriz inversa de 2 × 2</h3>

<p>La matriz inversa es aquella que, al multiplicarse por la matriz original, produce la matriz identidad. Se representa como A<sup>-1</sup>.</p>

<p>Para una matriz de la forma:</p>

<p>A = [[a, b], [c, d]]</p>

<p>Su inversa se calcula mediante la fórmula:</p>

<p>A<sup>-1</sup> = (1 / (ad - bc)) [[d, -b], [-c, a]]</p>

<p>Esta operación solamente es posible cuando el determinante ad - bc es diferente de cero.</p>

<p><strong>Ejemplo:</strong></p>

<p>A = [[2, 1], [3, 2]]</p>

<p>Primero calculamos el determinante:</p>
<p>det(A) = (2 × 2) - (1 × 3) = 1</p>

<p>Como el determinante es diferente de cero, podemos calcular la inversa:</p>

<p>A<sup>-1</sup> = [[2, -1], [-3, 2]]</p>

<h3>Conclusión</h3>

<p>Las matrices permiten organizar información y realizar operaciones matemáticas de manera estructurada. Sus operaciones básicas son fundamentales para estudiar determinantes, sistemas de ecuaciones y otros procedimientos del álgebra lineal.</p>

</section>

`;