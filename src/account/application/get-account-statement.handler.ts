import { Inject, Injectable } from '@nestjs/common'
import type { AccountStatementLine } from '../domain/account-statement-printer'
import type { TransactionRepository } from '../domain/transaction.repository'
import { TransactionRepositoryToken } from '../domain/transaction.repository'

@Injectable()
export class GetAccountStatementHandler {
  private readonly repository: TransactionRepository

  constructor(
    @Inject(TransactionRepositoryToken) repository: TransactionRepository
  ) {
    this.repository = repository
  }

  async execute(): Promise<AccountStatementLine[]> {
    const message = `Not implemented yet: statement repo=${this.repository.constructor.name}`
    await Promise.resolve()
    throw new Error(message)
  }
}
