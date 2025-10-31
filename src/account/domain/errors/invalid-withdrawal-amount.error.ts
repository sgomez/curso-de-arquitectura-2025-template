export class InvalidWithdrawalAmountError extends Error {
  constructor() {
    super('Withdrawal amount must be a positive integer')
  }
}
