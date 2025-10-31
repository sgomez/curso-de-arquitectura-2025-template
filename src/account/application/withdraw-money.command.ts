export class WithdrawMoneyCommand {
  readonly amount: number
  readonly occurredAt: Date | undefined

  constructor(amount: number, occurredAt?: Date) {
    this.amount = amount
    this.occurredAt = occurredAt
  }
}
