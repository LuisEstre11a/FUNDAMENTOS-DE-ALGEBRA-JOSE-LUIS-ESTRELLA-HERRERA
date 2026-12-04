// =============================================================
//  matriz.js — Operaciones con matrices
//
//  Aquí vive SOLO la matemática: nada de canvas ni de botones.
//  Una matriz es un arreglo de renglones:
//
//      const A = [[1, 2, 3],
//                 [4, 5, 6]];      // orden 2 × 3
//
//      A[1][2]  →  6               // renglón 2, columna 3 (desde 0)
//
//  En cada workshop vas a programar las funciones que tienen
//  "TODO". Puedes probarlas en la consola del navegador (F12):
//
//      sumar([[1, 2]], [[3, 4]])   →  [[4, 6]]
// =============================================================


// -------------------------------------------------------------
//  Herramientas ya hechas — úsalas dentro de tus funciones
// -------------------------------------------------------------

/** Regresa [m, n]: número de renglones y de columnas. */
function orden(A) {
  return [A.length, A[0].length];
}

/** true si A y B tienen el mismo orden. */
function mismoOrden(A, B) {
  return A.length === B.length && A[0].length === B[0].length;
}

/** Crea una matriz m × n llena con `valor` (0 si no le pasas nada). */
function crearMatriz(m, n, valor = 0) {
  const R = [];
  for (let i = 0; i < m; i++) {
    R.push(new Array(n).fill(valor));
  }
  return R;
}

/** Regresa una copia de A, para no modificar la original. */
function copiar(A) {
  return A.map(renglon => renglon.slice());
}

/**
 * true si v es 0 "en la práctica". La computadora guarda los decimales
 * con un error diminuto (0.1 + 0.2 da 0.30000000000000004), así que
 * después de dividir, un 0 puede quedar como 0.0000000000000001.
 */
function esCero(v) {
  return Math.abs(v) < 1e-10;
}

/** Quita ese error diminuto: 2.9999999999999996 → 3,  1e-17 → 0 */
function limpiar(v) {
  return Math.round(v * 1e10) / 1e10;
}

/** Marca una función como pendiente. Bórrala de tu función cuando la programes. */
function pendiente(nombre, workshop) {
  throw new Error(`${nombre}() todavía no está programada — ${workshop}.`);
}


// =============================================================
//  WORKSHOP 1 — Matrices                         Actividad #27
// =============================================================

/**
 * Suma A + B elemento con elemento.
 *
 * Si A y B NO son del mismo orden, la suma no existe:
 *     throw new Error('Para sumar, A y B deben tener el mismo orden.');
 *
 * Pista: crea R con crearMatriz(m, n) y recórrela con dos for
 *        (renglón i, columna j), igual que en la Semana 11.
 */
function sumar(A, B) {
  // TODO Workshop 1
  //pendiente('sumar', 'Workshop 1');
  if (!mismoOrden(A,B)) {
    throw new Error('Para sumar, A y B deben tener el mismo orden.');
  }
  // obtener las filas y las columnas
  const [filas, columnas] = orden(A);
  const Resultante = crearMatriz(filas, columnas);
  // algoritmo de la suma de matrices
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      // guardar la suma en la matriz R
      Resultante[f][c] = A[f][c] + B[f][c];
    }
  }
  // Regresamos el resultado
  return Resultante;
}

/**
 * Resta A − B elemento con elemento.
 * Misma condición que la suma: mismo orden.
 */
function restar(A, B) {
  // TODO Workshop 1
  //pendiente('restar', 'Workshop 1');
  if (!mismoOrden(A,B)) {
    throw new Error('Para restar, A y B deben tener el mismo orden.');
  }
  // obtener las filas y las columnas
  const [filas, columnas] = orden(A);
  const Resultante = crearMatriz(filas, columnas);
  // algoritmo de la resta de matrices
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      // guardar la resta en la matriz R
      Resultante[f][c] = A[f][c] - B[f][c];
    }
  }
  // Regresamos el resultado
  return Resultante;
}


/**
 * Multiplicación escalar k · A: multiplica CADA elemento por k.
 * En una imagen: k > 1 aclara, 0 < k < 1 oscurece.
 */
function escalar(k, A) {
  // TODO Workshop 1
  //pendiente('escalar', 'Workshop 1');
  const [filas, columnas] = orden(A);
  const Resultante = crearMatriz(filas, columnas);
  // Algoritmo para muliplicar elemento a elemento
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      Resultante[f][c] = k * A[f][c];
    }
  }
  return Resultante;
}

/**
 * Transpuesta: los renglones se vuelven columnas.
 * Si A es m × n, el resultado es n × m  →  R[j][i] = A[i][j]
 *
 * Ojo: el resultado NO tiene el mismo tamaño que A (salvo si es cuadrada).
 */
function transpuesta(A) {
  // TODO Workshop 1
  //pendiente('transpuesta', 'Workshop 1');
  const [filas, columnas] = orden(A);
  const Resultante = crearMatriz(columnas, filas);
  // Algoritmo para la transpuesta
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      Resultante[c][f] = A[f][c];
    }
  }
  return Resultante;
}

/**
 * Multiplicación matricial A · B: renglón por columna.
 *
 * Solo existe si las COLUMNAS de A son iguales a los RENGLONES de B:
 *     throw new Error('Para multiplicar, las columnas de A deben ser iguales a los renglones de B.');
 *
 * Si A es m × n y B es n × p, el resultado es m × p:
 *     R[i][j] = A[i][0]·B[0][j] + A[i][1]·B[1][j] + ... + A[i][n−1]·B[n−1][j]
 *
 * Pista: son TRES for (renglón i, columna j, y k para recorrer y sumar).
 */
function multiplicar(A, B) {
  // TODO Workshop 1
  //pendiente('multiplicar', 'Workshop 1');
  // obtener las filas y las columnas de cada matriz
  const [filasA, columnasA] = orden(A);
  const [filasB, columnasB] = orden(B);
  if (columnasA != filasB) {
    throw new Error('Para multiplicar, las columnas de A deben ser iguales a los renglones de B.');
  }
  // el resultado es de filasA × columnasB, lleno de ceros
  const Resultante = crearMatriz(filasA, columnasB);
  // algoritmo de la multiplicación: renglón por columna
  for (let f = 0; f < filasA; f++) {
    for (let c = 0; c < columnasB; c++) {
      // recorrer el renglón f de A y la columna c de B, y acumular
      for (let k = 0; k < columnasA; k++) {
        Resultante[f][c] = Resultante[f][c] + A[f][k] * B[k][c];
      }
    }
  }
  // Regresamos el resultado
  return Resultante;
}


// =============================================================
//  WORKSHOP 2 — Determinantes                    Actividad #30
//  (los botones de este workshop se agregan ese día)
// =============================================================

/** Determinante de una matriz 2 × 2:  ad − bc */
function det2(T) {
  // TODO Workshop 2
  //pendiente('det2', 'Workshop 2');
  const a = T[0][0];
  const b = T[0][1];
  const c = T[1][0];
  const d = T[1][1];

  const determinante = a * d - b * c;
  return determinante;
}

/**
 * Aplica la matriz 2 × 2 T al punto (x, y).
 * Regresa [x', y'] = [T00·x + T01·y,  T10·x + T11·y]
 */
function transformar(x, y, T) {
  // TODO Workshop 2
  //pendiente('transformar', 'Workshop 2');
  const a = T[0][0];
  const b = T[0][1];
  const c = T[1][0];
  const d = T[1][1];

  // renglón por columna: T · (x, y)
  const nuevaX = a * x + b * y;
  const nuevaY = c * x + d * y;
  return [nuevaX, nuevaY];
}

/**
 * Determinante de una matriz cuadrada de cualquier tamaño, por COFACTORES.
 * Regresa un NÚMERO, no una matriz.
 *
 * Si A no es cuadrada:
 *     throw new Error('El determinante solo existe para matrices cuadradas.');
 *
 * Pista: es recursiva.
 *   - Si A es 2 × 2, regresa det2(A).
 *   - Si no, recorre el renglón 0: para cada columna j, arma el MENOR
 *     (A sin el renglón 0 y sin la columna j) y suma
 *         (−1)^j · A[0][j] · determinante(menor)
 */
function determinante(A) {
  // TODO Workshop 2
  //pendiente('determinante', 'Workshop 2');
  const [filas, columnas] = orden(A);
  if (filas != columnas) {
    throw new Error('El determinante solo existe para matrices cuadradas.');
  }
  // caso 1 × 1: el determinante es el único elemento
  if (filas == 1) {
    return A[0][0];
  }
  // caso base: 2 × 2
  if (filas == 2 && columnas == 2) {
    const determinante = det2(A);
    return determinante;
  }
  // cofactores sobre el renglón 0
  let suma = 0;
  for (let c = 0; c < columnas; c++) {
    // armar el menor: A sin el renglón 0 y sin la columna c
    const menor = crearMatriz(filas - 1, columnas - 1);
    for (let f = 1; f < filas; f++) {
      let columnaMenor = 0;
      for (let j = 0; j < columnas; j++) {
        if (j != c) {
          menor[f - 1][columnaMenor] = A[f][j];
          columnaMenor++;
        }
      }
    }
    // signo del tablero: + − + − ...
    let signo = 1;
    if (c % 2 == 1) {
      signo = -1;
    }
    // sumar elemento · signo · determinante del menor
    suma = suma + signo * A[0][c] * determinante(menor);
  }
  // Regresamos el resultado
  return suma;
}


// =============================================================
//  WORKSHOP 3 — Sistemas de ecuaciones I         Actividad #33
// =============================================================

/**
 * Resuelve un sistema con Gauss-Jordan.
 * Recibe la matriz AUMENTADA [A | B] y regresa la solución
 * como arreglo: [x, y, z, ...]
 * Si un pivote es 0, intercambia renglones.
 */
function gaussJordan(aumentada) {
  // TODO Workshop 3
  //pendiente('gaussJordan', 'Workshop 3');
  // trabajamos sobre una copia para no modificar la original
  const M = copiar(aumentada);
  const [filas, columnas] = orden(M);

  for (let p = 0; p < filas; p++) {
    // 1) si el pivote es 0, buscar abajo un renglón para intercambiar
    if (esCero(M[p][p])) {
      let r = p + 1;
      while (r < filas && esCero(M[r][p])) {
        r++;
      }
      if (r == filas) {
        throw new Error('El sistema no tiene solución única: no hay pivote en la columna ' + (p + 1) + '.');
      }
      const temporal = M[p];
      M[p] = M[r];
      M[r] = temporal;
    }
    // 2) pivote → 1: dividir todo el renglón entre el pivote
    const pivote = M[p][p];
    for (let c = 0; c < columnas; c++) {
      M[p][c] = M[p][c] / pivote;
    }
    // 3) ceros arriba y abajo del pivote: Rf → Rf − factor · Rp
    for (let f = 0; f < filas; f++) {
      if (f != p) {
        const factor = M[f][p];
        for (let c = 0; c < columnas; c++) {
          M[f][c] = M[f][c] - factor * M[p][c];
        }
      }
    }
  }
  // la solución es la última columna
  const solucion = [];
  for (let f = 0; f < filas; f++) {
    solucion.push(limpiar(M[f][columnas - 1]));
  }
  // Regresamos el resultado
  return solucion;
}


// =============================================================
//  WORKSHOP 4 — Sistemas de ecuaciones II        Actividad #36
// =============================================================

/**
 * Inversa de una 2 × 2:  (1 / det) · [[d, −b], [−c, a]]
 * Si det = 0, regresa null: la transformación no se puede deshacer.
 */
function inversa2x2(T) {
  // TODO Workshop 4
  //pendiente('inversa2x2', 'Workshop 4');
  const a = T[0][0];
  const b = T[0][1];
  const c = T[1][0];
  const d = T[1][1];

  const determinante = det2(T);
  // si el determinante es 0, no hay inversa
  if (determinante == 0) {
    return null;
  }
  // intercambiar a y d, cambiar el signo de b y c, dividir entre el determinante
  const Resultante = [
    [ d / determinante, -b / determinante],
    [-c / determinante,  a / determinante]
  ];
  // Regresamos el resultado
  return Resultante;
}

/**
 * Inversa de una matriz cuadrada de cualquier tamaño, con Gauss-Jordan.
 *
 *     [ A | I ]   →  operaciones de renglón  →   [ I | A⁻¹ ]
 *
 * Si A no es cuadrada, lanza un error.
 * Si en alguna columna no hay pivote distinto de 0, A no tiene inversa
 * (su determinante es 0): regresa null.
 */
function inversa(A) {
  // TODO Workshop 4
  //pendiente('inversa', 'Workshop 4');
  const [filas, columnas] = orden(A);
  if (filas != columnas) {
    throw new Error('La inversa solo existe para matrices cuadradas.');
  }
  const n = filas;

  // 1) armar la aumentada [A | I]: n renglones y 2n columnas
  const M = crearMatriz(n, 2 * n);
  for (let f = 0; f < n; f++) {
    for (let c = 0; c < n; c++) {
      M[f][c] = A[f][c];
    }
    M[f][n + f] = 1;
  }

  // 2) Gauss-Jordan: la mitad izquierda se vuelve la identidad
  for (let p = 0; p < n; p++) {
    // si el pivote es 0, buscar abajo un renglón para intercambiar
    if (esCero(M[p][p])) {
      let r = p + 1;
      while (r < n && esCero(M[r][p])) {
        r++;
      }
      // no hay pivote: el determinante es 0 y no hay inversa
      if (r == n) {
        return null;
      }
      const temporal = M[p];
      M[p] = M[r];
      M[r] = temporal;
    }
    // pivote → 1
    const pivote = M[p][p];
    for (let c = 0; c < 2 * n; c++) {
      M[p][c] = M[p][c] / pivote;
    }
    // ceros arriba y abajo del pivote
    for (let f = 0; f < n; f++) {
      if (f != p) {
        const factor = M[f][p];
        for (let c = 0; c < 2 * n; c++) {
          M[f][c] = M[f][c] - factor * M[p][c];
        }
      }
    }
  }

  // 3) la mitad derecha es la inversa
  const Resultante = crearMatriz(n, n);
  for (let f = 0; f < n; f++) {
    for (let c = 0; c < n; c++) {
      Resultante[f][c] = limpiar(M[f][n + c]);
    }
  }
  // Regresamos el resultado
  return Resultante;
}