export class InvalidWithdrawalAmountError extends Error {
  constructor() {
    super('Amount must be a positive integer')
  }
}
