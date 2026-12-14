# 📝 Apuntes: Teoría de Conjuntos y map()

## 1. map() en JavaScript
*   Transforma cada elemento de un array y devuelve un array NUEVO del mismo tamaño.
*   **Sintaxis:** `array.map(function(elemento) { return elemento * 2; })`

## 2. Teoría de Conjuntos (Matemática Discreta)
Un conjunto es una colección de elementos únicos. Sean A y B dos conjuntos:
*   **Unión (A ∪ B):** Todos los elementos de A y B, sin repetir.
*   **Intersección (A ∩ B):** Los elementos que están en A Y en B a la vez.
*   **Diferencia (A - B):** Los elementos de A que NO están en B.

## 3. Conexión con Código
*   La intersección y diferencia se pueden hacer con `.filter()` y `.includes()`.
*   La unión se puede hacer con `new Set()` para eliminar duplicados automáticamente.