export class InvalidDepositAmountError extends Error {
  constructor() {
    super('Amount must be a positive integer')
  }
}
