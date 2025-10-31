import { Inject, Injectable } from '@nestjs/common'
import {
  type AccountStatementPrinter,
  AccountStatementPrinterToken,
} from '../domain/account-statement-printer'
import { Transaction } from '../domain/transaction'
import type { TransactionRepository } from '../domain/transaction.repository'
import { TransactionRepositoryToken } from '../domain/transaction.repository'
import type { WithdrawMoneyCommand } from './withdraw-money.command'

@Injectable()
export class WithdrawMoneyHandler {
  private readonly repository: TransactionRepository
  private readonly statementPrinter: AccountStatementPrinter

  constructor(
    @Inject(TransactionRepositoryToken)
    repository: TransactionRepository,
    @Inject(AccountStatementPrinterToken)
    statementPrinter: AccountStatementPrinter
  ) {
    this.repository = repository
    this.statementPrinter = statementPrinter
  }

  async execute(command: WithdrawMoneyCommand): Promise<Transaction> {
    const message = `Not implemented yet: withdraw amount=${command.amount} repo=${this.repository.constructor.name} printer=${this.statementPrinter.constructor.name}`
    await Promise.resolve()
    throw new Error(message)
  }
}
