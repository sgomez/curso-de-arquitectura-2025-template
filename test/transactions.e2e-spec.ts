import type { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import type { App } from 'supertest/types'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { AppModule } from '@/app.module'
import { PrismaService } from '@/prisma/prisma.service'

describe('Transactions (acceptance)', () => {
  let app: INestApplication<App>
  let prisma: PrismaService

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleRef.createNestApplication()
    await app.init()

    prisma = app.get(PrismaService)
  })

  beforeEach(async () => {
    await prisma.transaction.deleteMany({})
  })

  afterAll(async () => {
    await app.close()
  })

  it('stores a deposit transaction', async () => {
    const response = await request(app.getHttpServer())
      .post('/transactions/deposit')
      .send({ amount: 500 })
      .expect(201)

    const body = response.body

    expect(body.id).toBeGreaterThan(0)
    expect(body.amount).toBe(500)
    expect(body.type).toBe('DEPOSIT')
    expect(body.occurredAt).toBeTypeOf('string')

    const storedTransactions = await prisma.transaction.findMany({})
    expect(storedTransactions).toHaveLength(1)
    expect(storedTransactions[0].amount).toBe(500)
    expect(storedTransactions[0].type).toBe('DEPOSIT')
  })

  it('rejects deposits with non positive amounts', async () => {
    const response = await request(app.getHttpServer())
      .post('/transactions/deposit')
      .send({ amount: 0 })
      .expect(400)

    expect(response.body.message).toBe('Amount must be a positive integer')
  })
})
