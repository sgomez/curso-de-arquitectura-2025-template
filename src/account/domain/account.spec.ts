import { describe, expect, it } from 'vitest'
import { mock } from 'vitest-mock-extended'
import { Account } from './account'
import type { AccountStatementPrinter } from './account-statement-printer'
import { InvalidDepositAmountError } from './errors/invalid-deposit-amount.error'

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
})
