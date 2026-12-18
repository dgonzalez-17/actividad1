# Registro de uso de IA (resumen del grupo)

Obligatorio para la vídeo-memoria (criterio 6). El detalle de cada uso (prompts, resultado, correcciones, líneas y tiempo) está en un archivo por persona:

- [Yesid](yesid/IA.md): datos de prueba, detalle, checkout, carrito del Header, buscador y catálogo.
- [Edwin](edwin/IA.md): login y perfil.
- [Erick](erick/IA.md): carrito en localStorage, responsive y footer.

El enunciado pide usar IA para estilos CSS y datos de prueba. La lógica con IA está declarada igualmente en cada archivo.

## Totales para el vídeo

Criterio: **correcta** = sirvió tal cual; **parcial** = hubo que corregir o ajustar algo para que funcionara; **incorrecta** = la solución no resolvió lo pedido.

| Persona | Usos | Correctas | Parciales | Incorrectas | Líneas aprox. | Tiempo ahorrado |
| --- | --- | --- | --- | --- | --- | --- |
| Yesid | 3 | 1 | 2 | 0 | ~900 | ~6 h |
| Edwin | 6 | 4 | 2 | 0 | ~415 | ~3 h |
| Erick | 4 | 3 | 1 | 0 | ~110 | ~1,5 h |
| **Total** | **13** | **8** | **5** | **0** | **~1.425** | **~10,5 h** |

- % de respuestas correctas: **62 %** (8 de 13)
- % de respuestas parciales, corregidas a mano: **38 %** (5 de 13)
- % de respuestas incorrectas: **0 %**
- Correctas o parcialmente correctas, en conjunto: 100 %
- Líneas de código aproximadas generadas con IA: **~1.425**
- Tiempo estimado ahorrado: **~10,5 horas**

**Cómo se calcularon:** se suman los registros de cada persona. El uso de Erick sobre el carrito en localStorage se cuenta como parcial porque, al integrarlo, hubo que corregir la importación de `useEffect`, la posición de `carritoGuardado` y el `useState` (aunque el código de la IA era correcto). Los tiempos de Yesid y de Erick son estimaciones (Erick no los había rellenado; sus líneas salen de su `AVANCE.md`). No incluye el catálogo de 500 libros y las portadas SVG: quien los generó debe añadir su registro, y con ello subirían las líneas y las horas.

## Lecciones aprendidas

1. **Las restricciones del prompt hay que comprobarlas en el resultado.** A Edwin la IA le añadió `required` a los inputs aunque pidió solo estilos: se revisó el cambio y se quitó.
2. **Los errores más frecuentes aparecieron al integrar, no al generar.** Erick olvidó importar `useEffect` al pegar el código; Yesid tuvo que corregir un `setState` síncrono en un efecto y la lectura del formulario.
3. **Un prompt abierto deja que la IA decida el alcance.** Funcionó para empezar, pero conviene dar contexto, objetivo y límites.
4. **Para datos de prueba, las reglas explícitas funcionan.** Con bucles, fechas y totales calculados, Edwin obtuvo datos coherentes (la IA incluso evitó fechas futuras).
5. **La IA ahorra tiempo en lo repetitivo** (datos, CSS, estructuras), pero hay que probar lo que genera.
