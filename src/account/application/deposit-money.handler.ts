import { Inject, Injectable } from '@nestjs/common'
import { Account } from '../domain/account'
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
  private readonly account: Account

  constructor(
    @Inject(TransactionRepositoryToken)
    repository: TransactionRepository,
    account: Account
  ) {
    this.repository = repository
    this.account = account
  }

  async execute(command: DepositMoneyCommand): Promise<PersistedTransaction> {
    this.account.deposit(command.amount)
    const occurredAt = command.occurredAt ?? new Date()
    const transaction = AccountTransaction.createDeposit(
      command.amount,
      occurredAt
    )

    return await this.repository.saveDeposit(transaction)
  }
}
