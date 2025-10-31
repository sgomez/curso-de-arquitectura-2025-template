import { Module } from '@nestjs/common'
import { TransactionsController } from './api/transactions.controller'
import { DepositMoneyHandler } from './application/deposit-money.handler'
import { TransactionRepositoryToken } from './application/transaction.repository'
import { Account } from './domain/account'
import {
  type AccountStatementPrinter,
  AccountStatementPrinterToken,
} from './domain/account-statement-printer'
import { NullAccountStatementPrinter } from './infrastructure/null-account-statement-printer'
import { PrismaTransactionRepository } from './infrastructure/prisma-transaction.repository'

@Module({
  controllers: [TransactionsController],
  providers: [
    DepositMoneyHandler,
    PrismaTransactionRepository,
    NullAccountStatementPrinter,
    {
      provide: TransactionRepositoryToken,
      useExisting: PrismaTransactionRepository,
    },
    {
      provide: AccountStatementPrinterToken,
      useExisting: NullAccountStatementPrinter,
    },
    {
      provide: Account,
      useFactory: (printer: AccountStatementPrinter) => new Account(printer),
      inject: [AccountStatementPrinterToken],
    },
  ],
})
export class AccountModule {}
