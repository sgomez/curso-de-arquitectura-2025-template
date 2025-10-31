import { Injectable } from '@nestjs/common'
import { PrismaService } from '@/prisma/prisma.service'
import { Transaction } from '../domain/transaction'
import type { TransactionRepository } from '../domain/transaction.repository'

@Injectable()
export class PrismaTransactionRepository implements TransactionRepository {
  private readonly prisma: PrismaService

  constructor(prisma: PrismaService) {
    this.prisma = prisma
  }

  async list(): Promise<Transaction[]> {
    const results = await this.prisma.transaction.findMany({
      orderBy: { occurredAt: 'asc' },
    })

    return results.map((record) =>
      Transaction.rehydrate({
        id: record.id,
        amount: record.amount,
        occurredAt: record.occurredAt,
        type: record.type,
      })
    )
  }

  async save(transaction: Transaction): Promise<Transaction> {
    const created = await this.prisma.transaction.create({
      data: {
        amount: transaction.amount,
        occurredAt: transaction.occurredAt,
        type: transaction.type,
      },
    })

    return transaction.withId(created.id)
  }
}
