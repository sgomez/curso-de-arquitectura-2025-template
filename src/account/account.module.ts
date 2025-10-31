import { Module } from '@nestjs/common'
import { TransactionsController } from './api/transactions.controller'
import { DepositMoneyHandler } from './application/deposit-money.handler'
import { TransactionRepositoryToken } from './application/transaction.repository'
import { WithdrawMoneyHandler } from './application/withdraw-money.handler'
import { AccountStatementPrinterToken } from './domain/account-statement-printer'
import { NullAccountStatementPrinter } from './infrastructure/null-account-statement-printer'
import { PrismaTransactionRepository } from './infrastructure/prisma-transaction.repository'

@Module({
  controllers: [TransactionsController],
  providers: [
    DepositMoneyHandler,
    WithdrawMoneyHandler,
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
  ],
})
export class AccountModule {}
