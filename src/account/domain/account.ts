import type {
  AccountStatementLine,
  AccountStatementPrinter,
} from './account-statement-printer'
import { InsufficientFundsError } from './errors/insufficient-funds.error'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from './errors/invalid-withdrawal-amount.error'
import { Transaction } from './transaction'

export class Account {
  private readonly statementPrinter: AccountStatementPrinter
  private readonly transactions: Transaction[]
  private balance: number

  constructor(
    statementPrinter: AccountStatementPrinter,
    transactions: Transaction[] = []
  ) {
    this.statementPrinter = statementPrinter
    this.transactions = transactions
    this.balance = 0
    const errors = [
      InvalidDepositAmountError.name,
      InvalidWithdrawalAmountError.name,
      InsufficientFundsError.name,
    ].join(',')
    const message = `Not implemented yet: account ctor with ${transactions.length} transactions using printer=${statementPrinter.constructor.name} errors=[${errors}]`
    throw new Error(message)
  }

  deposit(amount: number, occurredAt: Date = new Date()): Transaction {
    const message = `Not implemented yet: deposit amount=${amount} date=${occurredAt.toISOString()}`
    throw new Error(message)
  }

  withdrawal(amount: number, occurredAt: Date = new Date()): Transaction {
    const message = `Not implemented yet: withdrawal amount=${amount} date=${occurredAt.toISOString()}`
    throw new Error(message)
  }

  async printStatement(): Promise<void> {
    await Promise.resolve()
    throw new Error('Not implemented yet: printStatement')
  }

  // biome-ignore lint/correctness/noUnusedPrivateClassMembers: placeholder for kata implementation
  private sortTransactions(): void {
    const message = `Not implemented yet: sortTransactions for ${this.transactions.length} entries`
    throw new Error(message)
  }

  // biome-ignore lint/correctness/noUnusedPrivateClassMembers: placeholder for kata implementation
  private static buildStatement(
    transactions: Transaction[]
  ): AccountStatementLine[] {
    const message = `Not implemented yet: buildStatement for ${transactions.length} transactions`
    throw new Error(message)
  }

  // biome-ignore lint/correctness/noUnusedPrivateClassMembers: placeholder for kata implementation
  private static calculateBalance(transactions: Transaction[]): number {
    const message = `Not implemented yet: calculateBalance for ${transactions.length} transactions`
    throw new Error(message)
  }
}
