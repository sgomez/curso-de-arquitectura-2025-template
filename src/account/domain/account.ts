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
    this.transactions = [...transactions].sort(
      (left, right) => left.occurredAt.getTime() - right.occurredAt.getTime()
    )
    this.balance = Account.calculateBalance(this.transactions)
  }

  deposit(amount: number, occurredAt: Date = new Date()): Transaction {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new InvalidDepositAmountError()
    }

    const transaction = Transaction.deposit(amount, occurredAt)
    this.transactions.push(transaction)
    this.balance += amount
    this.sortTransactions()

    return transaction
  }

  withdrawal(amount: number, occurredAt: Date = new Date()): Transaction {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new InvalidWithdrawalAmountError()
    }

    if (amount > this.balance) {
      throw new InsufficientFundsError()
    }

    const transaction = Transaction.withdrawal(amount, occurredAt)
    this.transactions.push(transaction)
    this.balance -= amount
    this.sortTransactions()

    return transaction
  }

  async printStatement(): Promise<void> {
    const statement = Account.buildStatement(this.transactions)
    await this.statementPrinter.print(statement)
  }

  private sortTransactions(): void {
    this.transactions.sort(
      (left, right) => left.occurredAt.getTime() - right.occurredAt.getTime()
    )
  }

  private static buildStatement(
    transactions: Transaction[]
  ): AccountStatementLine[] {
    let runningBalance = 0

    return transactions.map((transaction) => {
      runningBalance +=
        transaction.type === 'DEPOSIT'
          ? transaction.amount
          : -transaction.amount

      return {
        occurredAt: transaction.occurredAt,
        amount: transaction.amount,
        type: transaction.type,
        balance: runningBalance,
      }
    })
  }

  private static calculateBalance(transactions: Transaction[]): number {
    return transactions.reduce(
      (total, transaction) =>
        transaction.type === 'DEPOSIT'
          ? total + transaction.amount
          : total - transaction.amount,
      0
    )
  }
}
