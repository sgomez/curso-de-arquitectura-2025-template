export interface AccountTransactionProps {
  amount: number
  occurredAt: Date
}

export class AccountTransaction {
  private readonly props: AccountTransactionProps

  private constructor(props: AccountTransactionProps) {
    this.props = props
  }

  static createDeposit(amount: number, occurredAt: Date): AccountTransaction {
    return new AccountTransaction({
      amount,
      occurredAt,
    })
  }

  get amount(): number {
    return this.props.amount
  }

  get occurredAt(): Date {
    return this.props.occurredAt
  }
}
