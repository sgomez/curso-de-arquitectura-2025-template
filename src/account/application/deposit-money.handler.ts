import { Inject, Injectable } from '@nestjs/common'
import { Account } from '../domain/account'
import {
  type AccountStatementPrinter,
  AccountStatementPrinterToken,
} from '../domain/account-statement-printer'
import { Transaction } from '../domain/transaction'
import type { TransactionRepository } from '../domain/transaction.repository'
import { TransactionRepositoryToken } from '../domain/transaction.repository'
import type { DepositMoneyCommand } from './deposit-money.command'

@Injectable()
export class DepositMoneyHandler {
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

  async execute(command: DepositMoneyCommand): Promise<Transaction> {
    const history = await this.repository.list()
    const account = new Account(this.statementPrinter, history)

    const occurredAt = command.occurredAt ?? new Date()
    const transaction = account.deposit(command.amount, occurredAt)

    return this.repository.save(transaction)
  }
}
