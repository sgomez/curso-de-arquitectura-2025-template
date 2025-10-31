import type { AccountStatementPrinter } from './account-statement-printer'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'

export class Account {
  private readonly statementPrinter: AccountStatementPrinter

  constructor(statementPrinter: AccountStatementPrinter) {
    this.statementPrinter = statementPrinter
  }

  deposit(amount: number): void {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new InvalidDepositAmountError()
    }
  }

  withdrawal(_amount: number): void {
    throw new Error('Method not implemented yet')
  }

  async printStatement(): Promise<void> {
    await this.statementPrinter.print()
  }
}
