# Plan de Iteraciones de la Bank Kata

Este plan guía el desarrollo iterativo de la kata usando TDD, arquitectura hexagonal y Event Modeling. Cada iteración sigue el flujo `Controller → Command → Repository → Entity`, mantiene el código en inglés y utiliza Vitest para pruebas y Swagger como interfaz manual.

## Estrategia de pruebas
- Aplica TDD estricto: cada prueba se escribe antes del código de producción que la hace pasar.
- Mantén el triángulo de pruebas: pocas pruebas de aceptación (e2e) que cubran los flujos completos, pruebas de integración para las colaboraciones relevantes y más pruebas unitarias para afinar las reglas de dominio.
- Los tests de aceptación ejercitan la API pública y la base de datos; crea uno por flujo funcional clave.
- Los tests de integración aseguran que los adaptadores e infraestructura colaboran correctamente sin recorrer todo el stack.
- Los tests unitarios capturan reglas de negocio puras en la capa de dominio y actúan como red rápida de feedback.

## Iteración 1 – Arranque y depósito básico
- Crea la prueba de aceptación e2e en Vitest para `POST /transactions/deposit`, validando que un depósito correcto persiste la transacción con `type` `DEPOSIT`.
- Añade pruebas unitarias de `Account` que confirmen la aceptación de montos positivos, el rechazo de montos no positivos y la delegación de `printStatement` en el servicio inyectado.
- Implementa el controlador Nest, el command handler, el puerto de repositorio y la entidad `Account` (solo `deposit`, `withdrawal`, `printStatement`) respetando las reglas establecidas.
- Persiste la transacción en la tabla `Transaction` sin tocar todavía el read model.
- Documenta el endpoint en Swagger para poder probarlo manualmente.
- Señala el lugar exacto donde emitirás el evento `DepositWasDone`, pero no lo publiques aún (por ejemplo, deja un método vacío o un comentario).

## Iteración 2 – Retiros válidos
- Crea las pruebas de aceptación e2e para `POST /transactions/withdraw`: una para un retiro válido y otra para fondos insuficientes.
- Añade pruebas unitarias de `Account.withdrawal` que cubran montos válidos, montos no positivos y la validación de fondos disponibles.
- Introduce los casos de uso `WithdrawMoneyCommand` / `WithdrawMoneyHandler`, rehidratando la cuenta a partir del historial persistido.
- Amplía la infraestructura (repositorio Prisma) para listar transacciones y almacenar retiros con `type` `WITHDRAWAL`.
- Expone el endpoint `POST /transactions/withdraw` en el controlador, propagando los mensajes de error adecuados y documentándolo en Swagger.
- Señala el origen del evento `WithdrawWasDone` sin emitirlo todavía.

## Iteración 3 – Reporte de movimientos (statement)
- Crea la prueba de aceptación e2e para `GET /account/statement`, asegurando que lista transacciones ordenadas y muestra el saldo acumulado.
- Añade una prueba de integración que ejercite el servicio o repositorio encargado de recuperar transacciones y calcular el statement.
- Implementa `Account.printStatement` generando el reporte en memoria a partir de las transacciones persistidas.
- No persistas el balance en BD; calcula el saldo en la capa de dominio.
- Documenta el endpoint en Swagger.
- Crea una prueba unitaria de `Account.printStatement` para validar el cálculo acumulado con un conjunto reducido de transacciones.

## Iteración 4 – Modelado de eventos
- Crea primero una prueba de integración que verifique la emisión de `DepositWasDone` y `WithdrawWasDone` a través de un bus o event store en memoria.
- Convierte los TODOs de eventos en emisiones reales (`DepositWasDone`, `WithdrawWasDone`) dentro de la capa de dominio o aplicación.
- Define las estructuras de evento y un Event Store o bus simulado si es necesario para las pruebas.
- Añade tests que validen que cada comando emite el evento correspondiente.
- Documenta en el README o en un artefacto aparte cómo se modelan los flujos desde la perspectiva de Event Modeling.

## Iteración 5 – Read model de cuenta
- Crea primero una prueba de integración que verifique cómo, al procesar los eventos, el proyector actualiza `AccountReadModel` con `date`, `amount` y `balance`.
- Añade una prueba unitaria del proyector para cubrir la lógica pura de acumulación y orden.
- Introduce el uso del modelo `AccountReadModel` como materialización incremental.
- Implementa un proyector que reaccione a cada evento y actualice la tabla con `date`, `amount` y `balance`.
- Expone un endpoint adicional o enriquece `GET /account/statement` para servir datos desde la tabla materializada.
- Ajusta las pruebas de aceptación existentes para cubrir el consumo del read model.

## Iteración 6 – Refinamientos y extensiones
- Para cada nueva regla o caso borde identificado, comienza por la prueba correspondiente: unitarias para reglas de dominio específicas, de integración para colaboraciones adicionales y de aceptación cuando el flujo observable cambie.
- Revisa la arquitectura para asegurar que cada capa cumple responsabilidades únicas (controlador → aplicación → dominio → infraestructura).
- Considera casos borde (múltiples retiros, fechas fuera de orden, idempotencia de comandos).
- Ajusta la documentación Swagger para reflejar cualquier cambio de contrato.
- Refactoriza pruebas y código aplicando principios de diseño limpio y manteniendo la cobertura con Vitest.

Sigue ciclos cortos de TDD: escribe la prueba (rojo), implementa solo lo necesario (verde), refactoriza manteniendo la arquitectura hexagonal. Usa Swagger como apoyo para probar manualmente cada iteración una vez que los tests pasen.
