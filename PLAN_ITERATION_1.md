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
  - Cuerpo incluye `id` mayor que `0`, `amount` igual a `500`, `type` igual a `DEPOSIT`, `occurredAt` como cadena ISO y `description` nulo.  
  - La tabla `Transaction` contiene exactamente un registro con los mismos valores.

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

## Paso 3 – Prueba unitaria: depósito válido

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la suite:** `Account entity`
- **Nombre de la prueba:** `registers a deposit and updates the balance`
- **Arrange:**  
  - Instancia `Account` sin transacciones previas.  
  - Define una fecha fija para el depósito.
- **Act:** Invoca `account.deposit(100, occurredAt)`.
- **Assert:**  
  - La transacción devuelta tiene `amount` `100` y la fecha exacta usada.  
  - `account.getBalance()` retorna `100`.  
  - `account.getTransactions()` contiene una transacción.

## Paso 4 – Prueba unitaria: depósito inválido

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `throws an error when the amount is not positive`
- **Arrange:**  
  - Instancia `Account` vacía.  
  - Prepara la fecha fija.
- **Act:** Ejecuta `account.deposit(0, occurredAt)` dentro de una función.
- **Assert:**  
  - La llamada lanza `InvalidDepositAmountError`.  
  - El estado interno de la cuenta no cambia (opcional comprobar que el balance sigue en `0` si lo necesitas más adelante).

## Paso 5 – Implementación

1. **Dominio:**  
   - Crea `Account` con almacenamiento en memoria de transacciones y cálculo de balance.  
   - Define `AccountTransaction` y el error `InvalidDepositAmountError`.
2. **Aplicación:**  
   - Implementa `DepositMoneyCommand`, `DepositMoneyHandler` y la interfaz `TransactionRepository`.  
   - La `Account` dentro del handler solo debe validar y producir la transacción.
3. **Infraestructura:**  
   - Expone `PrismaModule` y `PrismaService`.  
   - Implementa `PrismaTransactionRepository` que graba en `Transaction` con `type` fijo `DEPOSIT`.
4. **Entrada/API:**  
   - Define `TransactionsController` con `POST /transactions/deposit`.  
   - Valida el cuerpo y convierte la respuesta a un DTO plano.  
   - Documenta el endpoint con Swagger (decoradores `@ApiTags`, `@ApiOperation`, `@ApiResponse`).
5. **Módulo principal:**  
   - Registra `AccountModule` y `PrismaModule` en `AppModule`.

Al finalizar, todos los tests (`npm run test` y `npm run test:e2e`) deben pasar sin necesidad de cambios adicionales. Guarda esta guía como apoyo para futuras iteraciones y refactors.
