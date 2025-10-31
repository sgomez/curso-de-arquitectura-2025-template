# Guía detallada – Iteración 3 (Estado de cuenta)

En esta fase generarás el estado de cuenta consolidando las transacciones históricas. Implementa cada capacidad siguiendo TDD y usando los repositorios existentes.

## Paso 1 – Prueba de aceptación: estado de cuenta ordenado

- **Archivo:** `test/transactions.e2e-spec.ts`
- **Nombre de la prueba:** `returns the account statement with running balance`
- **Arrange:**
  - Usa el `INestApplication` inicializado en `beforeAll` y la limpieza en `beforeEach`.
  - Registra un depósito y, tras una ligera espera, un retiro.
- **Act:** Envía `GET /transactions/statement`.
- **Assert:**
  - Respuesta HTTP `200`.
  - Cuerpo con un arreglo de objetos `{ date, amount, type, balance }` ordenados cronológicamente.
  - El saldo acumulado refleja depósitos como sumas y retiros como restas.

## Paso 2 – Prueba unitaria: líneas de estado correctas

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** reutiliza/actualiza `delegates statement printing to the injected printer`.
- **Arrange:**
  - Mock de `AccountStatementPrinter`.
  - Lista de transacciones combinando depósitos y retiros.
- **Act:** Invoca `await account.printStatement()`.
- **Assert:**
  - El mock recibe exactamente una llamada a `print` con las líneas ordenadas y el balance acumulado esperado.

## Paso 3 – Implementación

1. **Dominio:**
   - Amplía `Account` para almacenar el historial de transacciones, generar líneas con balance acumulado y devolver el `AccountTransaction` creado al depositar/retirar (incluyendo la fecha).
   - Ajusta `AccountStatementPrinter` para aceptar las líneas calculadas y actualiza las implementaciones existentes (`NullAccountStatementPrinter`).
2. **Aplicación:**
   - En los handlers de depósito y retiro, rehidrata la cuenta desde el repositorio, delega la creación de la transacción a la entidad (`deposit/withdrawal`) y persiste el resultado.
   - Crea `GetAccountStatementHandler` que consulta el repositorio, rehidrata la cuenta y usa un printer de acumulación para obtener las líneas.
3. **Infraestructura:**
   - Implementa `CollectingAccountStatementPrinter` para almacenar las líneas generadas.
   - Expón el handler de consulta en `AccountModule`.
4. **Entrada/API:**
   - Añade `GET /transactions/statement` al controlador, mapeando las líneas al formato JSON `{ date, amount, type, balance }` y documentándolo en Swagger.

## Paso 4 – Verificación

- Ejecuta `npm run lint`.
- Ejecuta `npm run test`.
- Ejecuta `npm run test:e2e`.

Una vez todo pase, puedes avanzar a la siguiente iteración (eventos y proyector del read model).
