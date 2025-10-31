import type { AccountTransaction } from '../domain/account-transaction'

export interface PersistedTransaction {
  id: number
  amount: number
  type: 'DEPOSIT' | 'WITHDRAWAL'
  occurredAt: Date
}

export interface TransactionRepository {
  listTransactions(): Promise<PersistedTransaction[]>
  saveDeposit(transaction: AccountTransaction): Promise<PersistedTransaction>
  saveWithdrawal(transaction: AccountTransaction): Promise<PersistedTransaction>
}

export const TransactionRepositoryToken = Symbol('TransactionRepository')
