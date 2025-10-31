import type { Transaction } from './transaction'

export interface TransactionRepository {
  list(): Promise<Transaction[]>
  save(transaction: Transaction): Promise<Transaction>
}

export const TransactionRepositoryToken = Symbol('TransactionRepository')
