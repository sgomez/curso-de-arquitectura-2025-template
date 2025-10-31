import type { AccountStatementPrinter } from './account-statement-printer'
import { AccountTransaction } from './account-transaction'
import { InsufficientFundsError } from './errors/insufficient-funds.error'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from './errors/invalid-withdrawal-amount.error'

export class Account {
  private readonly statementPrinter: AccountStatementPrinter
  private balance: number

  constructor(
    statementPrinter: AccountStatementPrinter,
    transactions: AccountTransaction[] = []
  ) {
    this.statementPrinter = statementPrinter
    this.balance = Account.calculateBalance(transactions)
  }

  deposit(amount: number): void {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new InvalidDepositAmountError()
    }

    this.balance += amount
  }

  withdrawal(amount: number): void {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new InvalidWithdrawalAmountError()
    }

    if (amount > this.balance) {
      throw new InsufficientFundsError()
    }

    this.balance -= amount
  }

  async printStatement(): Promise<void> {
    await this.statementPrinter.print()
  }

  private static calculateBalance(transactions: AccountTransaction[]): number {
    return transactions.reduce(
      (total, transaction) =>
        transaction.type === 'DEPOSIT'
          ? total + transaction.amount
          : total - transaction.amount,
      0
    )
  }
}
