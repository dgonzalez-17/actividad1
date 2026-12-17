## #1 — Guardar el carrito en localStorage (17 dic)

**Herramienta:** Claude Code (Claude Opus 5.5)
**Prompt:**
> 1. Ya, entonces, paso a paso, ¿qué hago primero?
> 2. Dame para copiar y pegar, por favor.
> 3. Revisa si está bien primero.

**Nota:** esta parte es lógica, no estilos. La declaro para que el registro sea completo.
**Resultado:** correcto
**Qué falló y cómo lo corregí:** el código de la IA era correcto, pero al integrarlo me faltó importar `useEffect`, puse `carritoGuardado` dentro del componente y dejé `useState([])`. La IA me señaló los errores y los corregí.
**Líneas generadas:** ~17
**Tiempo estimado ahorrado:** ___ min
**Capturas:** `docs/erick/capturas/01-prompt.png`, `01-carrito.png`