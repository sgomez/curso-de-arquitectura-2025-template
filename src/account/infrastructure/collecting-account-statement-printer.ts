import type {
  AccountStatementLine,
  AccountStatementPrinter,
} from '../domain/account-statement-printer'

export class CollectingAccountStatementPrinter
  implements AccountStatementPrinter
{
  private readonly lines: AccountStatementLine[] = []

  print(statement: AccountStatementLine[]): Promise<void> {
    this.lines.splice(0, this.lines.length, ...statement)

    return Promise.resolve()
  }

  getStatement(): AccountStatementLine[] {
    return [...this.lines]
  }
}
