import { Inject, Injectable } from '@nestjs/common'
import { Account } from '../domain/account'
import type { AccountStatementLine } from '../domain/account-statement-printer'
import { AccountTransaction } from '../domain/account-transaction'
import { CollectingAccountStatementPrinter } from '../infrastructure/collecting-account-statement-printer'
import type { TransactionRepository } from './transaction.repository'
import { TransactionRepositoryToken } from './transaction.repository'

@Injectable()
export class GetAccountStatementHandler {
  private readonly repository: TransactionRepository

  constructor(
    @Inject(TransactionRepositoryToken) repository: TransactionRepository
  ) {
    this.repository = repository
  }

  async execute(): Promise<AccountStatementLine[]> {
    const transactions = await this.repository.listTransactions()
    const printer = new CollectingAccountStatementPrinter()

    const account = new Account(
      printer,
      transactions.map((persisted) =>
        AccountTransaction.rehydrate({
          amount: persisted.amount,
          occurredAt: persisted.occurredAt,
          type: persisted.type,
        })
      )
    )

    await account.printStatement()

    return printer.getStatement()
  }
}
