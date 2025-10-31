# Guía detallada – Iteración 1 (Depósitos)

La meta de la primera iteración es exponer `POST /transactions/deposit`, validar el monto a nivel dominio y persistir la transacción en la base de datos utilizando Prisma. Sigue los pasos en el orden indicado y escribe cada prueba antes de implementar el código que la haga pasar.

## Paso 1 – Prueba de aceptación: depósito exitoso

- **Archivo:** `test/transactions.e2e-spec.ts`
- **Nombre de la prueba:** `stores a deposit transaction`
- **Arrange:**  
  - Construye el módulo Nest con `AppModule`.  
  - Limpia la tabla `Transaction` utilizando `PrismaService`.  
  - Prepara el payload `{ amount: 500 }`.
- **Act:** Haz un `POST` a `/transactions/deposit` con el payload.
- **Assert:**  
  - Respuesta HTTP `201`.  
  - Cuerpo incluye `id` mayor que `0`, `amount` igual a `500`, `type` igual a `DEPOSIT` y `occurredAt` como cadena ISO.  
  - La tabla `Transaction` contiene exactamente un registro con esos valores.

## Paso 2 – Prueba de aceptación: monto inválido

- **Archivo:** `test/transactions.e2e-spec.ts`
- **Nombre de la prueba:** `rejects deposits with non positive amounts`
- **Arrange:**  
  - Usa el mismo `INestApplication` del `beforeAll`.  
  - Asegura la tabla vacía con `deleteMany`.  
  - Define el payload `{ amount: 0 }` (puedes añadir casos negativos después).
- **Act:** Haz un `POST` a `/transactions/deposit` con el payload inválido.
- **Assert:**  
  - Respuesta HTTP `400`.  
  - El cuerpo contiene el mensaje `Amount must be a positive integer`.  
  - La tabla `Transaction` permanece vacía.

## Paso 3 – Prueba unitaria: depósito aceptado

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la suite:** `Account`
- **Nombre de la prueba:** `allows depositing a positive integer amount`
- **Arrange:**  
  - Crea un mock del `AccountStatementPrinter` con `vitest-mock-extended`.  
  - Instancia `Account` pasando el mock al constructor.
- **Act:** Invoca `account.deposit(100)`.
- **Assert:**  
  - La llamada no lanza ninguna excepción.

## Paso 4 – Prueba unitaria: depósito inválido

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `rejects non positive amounts when depositing`
- **Arrange:**  
  - Reutiliza la creación de `Account` con un mock del printer.
- **Act:** Ejecuta `account.deposit(0)` dentro de una función.
- **Assert:**  
  - La llamada lanza `InvalidDepositAmountError`.

## Paso 5 – Prueba unitaria: impresión de extracto

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `delegates statement printing to the injected printer`
- **Arrange:**  
  - Mock del printer y una instancia de `Account`.
- **Act:** Ejecuta `await account.printStatement()`.
- **Assert:**  
  - El mock recibe exactamente una llamada a `print()`.

## Paso 6 – Implementación

1. **Dominio:**  
   - Implementa `Account` respetando el contrato de la kata (`deposit`, `withdrawal`, `printStatement`).  
   - Valida el monto positivo en `deposit` y delega `printStatement` en una dependencia `AccountStatementPrinter`.  
   - Define `AccountTransaction` centrado en valor y fecha del movimiento, además del error `InvalidDepositAmountError`.
2. **Aplicación:**  
   - Implementa `DepositMoneyCommand` (solo monto y fecha opcional).  
   - Haz que el `DepositMoneyHandler` use la entidad `Account` para validar y construya el `AccountTransaction` antes de persistirlo.  
   - Declara la interfaz `TransactionRepository`.
3. **Infraestructura:**  
   - Expone `PrismaModule` y `PrismaService`.  
   - Implementa `PrismaTransactionRepository` que almacena el depósito con `amount`, `occurredAt` y `type`.
4. **Entrada/API:**  
   - Define `TransactionsController` con `POST /transactions/deposit`.  
   - Valida que `amount` sea entero positivo y transforma la respuesta.  
   - Documenta el endpoint con Swagger.
5. **Módulo principal:**  
   - Registra `AccountModule` y `PrismaModule` en `AppModule`.

Al finalizar, todos los tests (`npm run test` y `npm run test:e2e`) deben pasar sin necesidad de cambios adicionales. Guarda esta guía como apoyo para futuras iteraciones y refactors.
