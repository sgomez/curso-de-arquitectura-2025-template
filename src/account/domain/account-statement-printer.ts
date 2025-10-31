export interface AccountStatementPrinter {
  print(): Promise<void>
}

export const AccountStatementPrinterToken = Symbol('AccountStatementPrinter')
