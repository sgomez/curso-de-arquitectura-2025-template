import { describe, expect, it } from 'vitest'
import { mock } from 'vitest-mock-extended'
import { Account } from './account'
import type { AccountStatementPrinter } from './account-statement-printer'
import { InsufficientFundsError } from './errors/insufficient-funds.error'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from './errors/invalid-withdrawal-amount.error'
import { Transaction } from './transaction'

describe.skip('Account', () => {
  it('allows depositing a positive integer amount', () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    const occurredAt = new Date('2024-01-01T09:00:00.000Z')

    const transaction = account.deposit(100, occurredAt)

    expect(transaction.amount).toBe(100)
    expect(transaction.type).toBe('DEPOSIT')
    expect(transaction.occurredAt).toBe(occurredAt)
  })

  it('rejects non positive amounts when depositing', () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    expect(() => account.deposit(0)).toThrowError(InvalidDepositAmountError)
  })

  it('delegates statement printing to the injected printer', async () => {
    const printer = mock<AccountStatementPrinter>()
    printer.print.mockResolvedValue()
    const transactions = [
      Transaction.deposit(100, new Date('2024-01-01T10:00:00.000Z')),
      Transaction.withdrawal(40, new Date('2024-01-02T10:00:00.000Z')),
    ]
    const account = new Account(printer, transactions)

    await account.printStatement()

    expect(printer.print).toHaveBeenCalledWith([
      {
        occurredAt: new Date('2024-01-01T10:00:00.000Z'),
        amount: 100,
        type: 'DEPOSIT',
        balance: 100,
      },
      {
        occurredAt: new Date('2024-01-02T10:00:00.000Z'),
        amount: 40,
        type: 'WITHDRAWAL',
        balance: 60,
      },
    ])
  })

  it('allows withdrawing when funds are available', () => {
    const printer = mock<AccountStatementPrinter>()
    const existingTransactions = [
      Transaction.deposit(200, new Date('2024-01-02T10:00:00.000Z')),
    ]
    const account = new Account(printer, existingTransactions)

    const transaction = account.withdrawal(150)

    expect(transaction.amount).toBe(150)
    expect(transaction.type).toBe('WITHDRAWAL')
  })

  it('rejects non positive amounts when withdrawing', () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    expect(() => account.withdrawal(0)).toThrowError(
      InvalidWithdrawalAmountError
    )
  })

  it('rejects withdrawals that exceed available funds', () => {
    const printer = mock<AccountStatementPrinter>()
    const existingTransactions = [
      Transaction.deposit(100, new Date('2024-01-02T10:00:00.000Z')),
    ]
    const account = new Account(printer, existingTransactions)

    expect(() => account.withdrawal(150)).toThrowError(InsufficientFundsError)
  })
})
