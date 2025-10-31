export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL'

export interface TransactionProps {
  id?: number
  amount: number
  occurredAt: Date
  type: TransactionType
}

export class Transaction {
  private readonly props: TransactionProps

  private constructor(props: TransactionProps) {
    this.props = props
  }

  static deposit(amount: number, occurredAt: Date): Transaction {
    return new Transaction({
      amount,
      occurredAt,
      type: 'DEPOSIT',
    })
  }

  static withdrawal(amount: number, occurredAt: Date): Transaction {
    return new Transaction({
      amount,
      occurredAt,
      type: 'WITHDRAWAL',
    })
  }

  static rehydrate(props: TransactionProps): Transaction {
    return new Transaction(props)
  }

  withId(id: number): Transaction {
    return new Transaction({
      ...this.props,
      id,
    })
  }

  get id(): number | undefined {
    return this.props.id
  }

  get amount(): number {
    return this.props.amount
  }

  get occurredAt(): Date {
    return this.props.occurredAt
  }

  get type(): TransactionType {
    return this.props.type
  }
}
