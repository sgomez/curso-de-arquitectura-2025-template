import { Injectable } from '@nestjs/common'
import type {
  AccountStatementLine,
  AccountStatementPrinter,
} from '../domain/account-statement-printer'

@Injectable()
export class NullAccountStatementPrinter implements AccountStatementPrinter {
  async print(_statement: AccountStatementLine[]): Promise<void> {
    // No-op implementation for the first iteration of the kata.
  }
}
