import type { AccountTransaction } from '../domain/account-transaction'

export interface PersistedTransaction {
  id: number
  amount: number
  type: string
  occurredAt: Date
}

export interface TransactionRepository {
  saveDeposit(transaction: AccountTransaction): Promise<PersistedTransaction>
}

export const TransactionRepositoryToken = Symbol('TransactionRepository')
