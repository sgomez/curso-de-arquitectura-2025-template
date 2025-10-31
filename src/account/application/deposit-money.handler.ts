import { Inject, Injectable } from '@nestjs/common'
import { Account } from '../domain/account'
import {
  type AccountStatementPrinter,
  AccountStatementPrinterToken,
} from '../domain/account-statement-printer'
import { AccountTransaction } from '../domain/account-transaction'
import type { DepositMoneyCommand } from './deposit-money.command'
import type {
  PersistedTransaction,
  TransactionRepository,
} from './transaction.repository'
import { TransactionRepositoryToken } from './transaction.repository'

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

  async execute(command: DepositMoneyCommand): Promise<PersistedTransaction> {
    const history = await this.repository.listTransactions()
    const account = new Account(
      this.statementPrinter,
      history.map((persisted) =>
        AccountTransaction.rehydrate({
          amount: persisted.amount,
          occurredAt: persisted.occurredAt,
          type: persisted.type,
        })
      )
    )

    account.deposit(command.amount)

    const occurredAt = command.occurredAt ?? new Date()
    const transaction = AccountTransaction.createDeposit(
      command.amount,
      occurredAt
    )

    return this.repository.saveDeposit(transaction)
  }
}
