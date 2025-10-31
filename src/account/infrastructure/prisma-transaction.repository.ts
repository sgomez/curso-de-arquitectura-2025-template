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

    return {
      id: created.id,
      amount: created.amount,
      type: created.type,
      occurredAt: created.occurredAt,
    }
  }
}
