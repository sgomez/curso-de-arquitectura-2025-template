export class InvalidDepositAmountError extends Error {
  constructor() {
    super('Deposit amount must be a positive integer')
  }
}
