export interface AccountStatementLine {
  occurredAt: Date
  amount: number
  type: 'DEPOSIT' | 'WITHDRAWAL'
  balance: number
}

export interface AccountStatementPrinter {
  print(statement: AccountStatementLine[]): Promise<void>
}

export const AccountStatementPrinterToken = Symbol('AccountStatementPrinter')
