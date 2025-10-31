export interface AccountTransactionProps {
  amount: number
  occurredAt: Date
  type: 'DEPOSIT' | 'WITHDRAWAL'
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
      type: 'DEPOSIT',
    })
  }

  static createWithdrawal(
    amount: number,
    occurredAt: Date
  ): AccountTransaction {
    return new AccountTransaction({
      amount,
      occurredAt,
      type: 'WITHDRAWAL',
    })
  }

  static rehydrate(props: AccountTransactionProps): AccountTransaction {
    return new AccountTransaction(props)
  }

  get amount(): number {
    return this.props.amount
  }

  get occurredAt(): Date {
    return this.props.occurredAt
  }

  get type(): 'DEPOSIT' | 'WITHDRAWAL' {
    return this.props.type
  }
}
