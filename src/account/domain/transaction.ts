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
    const message = `Not implemented yet: transaction.deposit amount=${amount} date=${occurredAt.toISOString()}`
    throw new Error(message)
  }

  static withdrawal(amount: number, occurredAt: Date): Transaction {
    const message = `Not implemented yet: transaction.withdrawal amount=${amount} date=${occurredAt.toISOString()}`
    throw new Error(message)
  }

  static rehydrate(props: TransactionProps): Transaction {
    const message = `Not implemented yet: transaction.rehydrate props=${JSON.stringify({ ...props, occurredAt: props.occurredAt.toISOString?.() ?? props.occurredAt })}`
    throw new Error(message)
  }

  withId(id: number): Transaction {
    const state = JSON.stringify(this.props)
    const message = `Not implemented yet: transaction.withId id=${id} state=${state}`
    throw new Error(message)
  }

  get id(): number | undefined {
    const message = `Not implemented yet: transaction.id getter state=${JSON.stringify(this.props)}`
    throw new Error(message)
  }

  get amount(): number {
    const message = `Not implemented yet: transaction.amount getter state=${JSON.stringify(this.props)}`
    throw new Error(message)
  }

  get occurredAt(): Date {
    const message = `Not implemented yet: transaction.occurredAt getter state=${JSON.stringify(this.props)}`
    throw new Error(message)
  }

  get type(): TransactionType {
    const message = `Not implemented yet: transaction.type getter state=${JSON.stringify(this.props)}`
    throw new Error(message)
  }
}
