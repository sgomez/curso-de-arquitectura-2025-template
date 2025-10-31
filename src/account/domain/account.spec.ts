import { describe, expect, it } from 'vitest'
import { mock } from 'vitest-mock-extended'
import { Account } from './account'
import type { AccountStatementPrinter } from './account-statement-printer'
import { AccountTransaction } from './account-transaction'
import { InsufficientFundsError } from './errors/insufficient-funds.error'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from './errors/invalid-withdrawal-amount.error'

describe('Account', () => {
  it('allows depositing a positive integer amount', () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    expect(() => account.deposit(100)).not.toThrow()
  })

  it('rejects non positive amounts when depositing', () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    expect(() => account.deposit(0)).toThrowError(InvalidDepositAmountError)
  })

  it('delegates statement printing to the injected printer', async () => {
    const printer = mock<AccountStatementPrinter>()
    const account = new Account(printer)

    await account.printStatement()

    expect(printer.print).toHaveBeenCalledTimes(1)
  })

  it('allows withdrawing when funds are available', () => {
    const printer = mock<AccountStatementPrinter>()
    const existingTransactions = [
      AccountTransaction.createDeposit(
        200,
        new Date('2024-01-02T10:00:00.000Z')
      ),
    ]
    const account = new Account(printer, existingTransactions)

    expect(() => account.withdrawal(150)).not.toThrow()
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
      AccountTransaction.createDeposit(
        100,
        new Date('2024-01-02T10:00:00.000Z')
      ),
    ]
    const account = new Account(printer, existingTransactions)

    expect(() => account.withdrawal(150)).toThrowError(InsufficientFundsError)
  })
})
