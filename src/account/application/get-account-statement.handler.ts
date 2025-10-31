import { Inject, Injectable } from '@nestjs/common'
import { Account } from '../domain/account'
import type { AccountStatementLine } from '../domain/account-statement-printer'
import type { TransactionRepository } from '../domain/transaction.repository'
import { TransactionRepositoryToken } from '../domain/transaction.repository'
import { CollectingAccountStatementPrinter } from '../infrastructure/collecting-account-statement-printer'

@Injectable()
export class GetAccountStatementHandler {
  private readonly repository: TransactionRepository

  constructor(
    @Inject(TransactionRepositoryToken) repository: TransactionRepository
  ) {
    this.repository = repository
  }

  async execute(): Promise<AccountStatementLine[]> {
    const transactions = await this.repository.list()
    const printer = new CollectingAccountStatementPrinter()

    const account = new Account(printer, transactions)

    await account.printStatement()

    return printer.getStatement()
  }
}
