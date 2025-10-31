import { Injectable } from '@nestjs/common'
import { PrismaService } from '@/prisma/prisma.service'
import type {
  PersistedTransaction,
  TransactionRepository,
} from '../application/transaction.repository'
import type { AccountTransaction } from '../domain/account-transaction'

@Injectable()
export class PrismaTransactionRepository implements TransactionRepository {
  private readonly prisma: PrismaService

  constructor(prisma: PrismaService) {
    this.prisma = prisma
  }

  async listTransactions(): Promise<PersistedTransaction[]> {
    const results = await this.prisma.transaction.findMany({
      orderBy: { occurredAt: 'asc' },
    })

    return results.map((record) => this.toPersisted(record))
  }

  async saveDeposit(
    transaction: AccountTransaction
  ): Promise<PersistedTransaction> {
    const created = await this.prisma.transaction.create({
      data: {
        amount: transaction.amount,
        occurredAt: transaction.occurredAt,
        type: 'DEPOSIT',
      },
    })

    return this.toPersisted(created)
  }

  async saveWithdrawal(
    transaction: AccountTransaction
  ): Promise<PersistedTransaction> {
    const created = await this.prisma.transaction.create({
      data: {
        amount: transaction.amount,
        occurredAt: transaction.occurredAt,
        type: 'WITHDRAWAL',
      },
    })

    return this.toPersisted(created)
  }

  private toPersisted(record: {
    id: number
    amount: number
    type: 'DEPOSIT' | 'WITHDRAWAL'
    occurredAt: Date
  }): PersistedTransaction {
    return {
      id: record.id,
      amount: record.amount,
      type: record.type,
      occurredAt: record.occurredAt,
    }
  }
}
