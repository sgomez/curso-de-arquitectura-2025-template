import type { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import type { App } from 'supertest/types'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { AppModule } from '@/app.module'
import { PrismaService } from '@/prisma/prisma.service'

describe.skip('Transactions (acceptance)', () => {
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

  it('stores a withdrawal transaction when funds are available', async () => {
    await request(app.getHttpServer())
      .post('/transactions/deposit')
      .send({ amount: 800 })
      .expect(201)

    const response = await request(app.getHttpServer())
      .post('/transactions/withdraw')
      .send({ amount: 300 })
      .expect(201)

    const body = response.body

    expect(body.id).toBeGreaterThan(0)
    expect(body.amount).toBe(300)
    expect(body.type).toBe('WITHDRAWAL')
    expect(body.occurredAt).toBeTypeOf('string')

    const storedTransactions = await prisma.transaction.findMany({
      orderBy: { occurredAt: 'asc' },
    })
    expect(storedTransactions).toHaveLength(2)
    expect(storedTransactions[0].type).toBe('DEPOSIT')
    expect(storedTransactions[1].type).toBe('WITHDRAWAL')
    expect(storedTransactions[1].amount).toBe(300)
  })

  it('rejects withdrawals when funds are insufficient', async () => {
    const response = await request(app.getHttpServer())
      .post('/transactions/withdraw')
      .send({ amount: 100 })
      .expect(400)

    expect(response.body.message).toBe('Insufficient funds')

    const storedTransactions = await prisma.transaction.findMany({})
    expect(storedTransactions).toHaveLength(0)
  })

  it('returns the account statement with running balance', async () => {
    await request(app.getHttpServer())
      .post('/transactions/deposit')
      .send({ amount: 400 })
      .expect(201)

    await new Promise((resolve) => setTimeout(resolve, 5))

    await request(app.getHttpServer())
      .post('/transactions/withdraw')
      .send({ amount: 150 })
      .expect(201)

    const response = await request(app.getHttpServer())
      .get('/transactions/statement')
      .expect(200)

    const body = response.body as Array<{
      date: string
      amount: number
      type: string
      balance: number
    }>

    expect(body).toHaveLength(2)
    expect(body[0]).toMatchObject({
      amount: 400,
      type: 'DEPOSIT',
      balance: 400,
    })
    expect(new Date(body[0].date).toISOString()).toBe(body[0].date)

    expect(body[1]).toMatchObject({
      amount: 150,
      type: 'WITHDRAWAL',
      balance: 250,
    })
    expect(new Date(body[1].date).toISOString()).toBe(body[1].date)
  })
})
