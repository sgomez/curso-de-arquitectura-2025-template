# Guía detallada – Iteración 2 (Retiros)

Esta iteración introduce el retiro de efectivo respetando el historial de transacciones para validar saldo disponible. Continúa trabajando con TDD: escribe cada prueba antes del código que la satisface.

## Paso 1 – Prueba de aceptación: retiro exitoso

- **Archivo:** `test/transactions.e2e-spec.ts`
- **Nombre de la prueba:** `stores a withdrawal transaction when funds are available`
- **Arrange:**  
  - Usa el `INestApplication` levantado en `beforeAll`.  
  - Limpia la tabla `Transaction` en el `beforeEach`.  
  - Registra primero un depósito válido (`POST /transactions/deposit` con `{ amount: 800 }`).
- **Act:** Lanza un `POST /transactions/withdraw` con `{ amount: 300 }`.
- **Assert:**  
  - Respuesta HTTP `201`.  
  - El cuerpo devuelve `id > 0`, `amount` `300`, `type` `WITHDRAWAL`, `occurredAt` en formato ISO.  
  - La base de datos contiene dos filas: primero el depósito, luego el retiro con `amount` `300`.

## Paso 2 – Prueba de aceptación: fondos insuficientes

- **Archivo:** `test/transactions.e2e-spec.ts`
- **Nombre de la prueba:** `rejects withdrawals when funds are insufficient`
- **Arrange:**  
  - Mantén la tabla vacía (no registres depósitos).  
  - Prepara el payload `{ amount: 100 }`.
- **Act:** Haz `POST /transactions/withdraw` con el payload.
- **Assert:**  
  - Respuesta HTTP `400`.  
  - Mensaje `Insufficient funds`.  
  - La tabla `Transaction` continúa vacía.

## Paso 3 – Prueba unitaria: retiro válido

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `allows withdrawing when funds are available`
- **Arrange:**  
  - Crea un mock de `AccountStatementPrinter`.  
  - Instancia `Account` con un depósito histórico usando `AccountTransaction.createDeposit(...)`.
- **Act:** Ejecuta `account.withdrawal(150)`.
- **Assert:**  
  - La llamada no lanza excepciones.

## Paso 4 – Prueba unitaria: monto inválido

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `rejects non positive amounts when withdrawing`
- **Arrange:**  
  - Misma construcción de `Account` con mock del printer.
- **Act:** Ejecuta `account.withdrawal(0)` dentro de una función.
- **Assert:**  
  - Lanza `InvalidWithdrawalAmountError`.

## Paso 5 – Prueba unitaria: fondos insuficientes

- **Archivo:** `src/account/domain/account.spec.ts`
- **Nombre de la prueba:** `rejects withdrawals that exceed available funds`
- **Arrange:**  
  - Instancia `Account` con un depósito histórico cuyo monto sea menor al retiro.
- **Act:** Ejecuta `account.withdrawal(150)` con saldo disponible de `100`.
- **Assert:**  
  - Lanza `InsufficientFundsError`.

## Paso 6 – Implementación

1. **Dominio:**  
   - Extiende `Account` para mantener el balance a partir de transacciones iniciales.  
   - Implementa la lógica de `withdrawal` validando montos positivos y fondos suficientes.  
   - Declara los errores `InvalidWithdrawalAmountError` e `InsufficientFundsError`.  
   - Añade `AccountTransaction.createWithdrawal` y `rehydrate` para reconstruir históricos.
2. **Aplicación:**  
   - Crea `WithdrawMoneyCommand` y `WithdrawMoneyHandler`.  
   - En ambos handlers (`Deposit` y `Withdraw`), carga el historial mediante el repositorio para rehidratar la cuenta con el statement printer inyectado.
3. **Infraestructura:**  
   - Amplía `TransactionRepository` para listar transacciones y guardar retiros.  
   - Ajusta `PrismaTransactionRepository` para usar `TransactionType` y persistir `WITHDRAWAL`.  
   - Asegúrate de que la tabla `Transaction` tenga un enum `TransactionType` (`DEPOSIT`, `WITHDRAWAL`).
4. **Entrada/API:**  
   - Agrega `POST /transactions/withdraw` en el controlador con validaciones de entrada.  
   - Maneja los errores de dominio (`InvalidWithdrawalAmountError`, `InsufficientFundsError`) devolviendo `400`.  
   - Documenta el endpoint con Swagger.
5. **Módulo:**  
   - Registra `WithdrawMoneyHandler` y garantiza que el statement printer se inyecta en ambos handlers.

Al concluir, ejecuta `npm run test` y `npm run test:e2e` para verificar el flujo completo antes de pasar a la siguiente iteración.
