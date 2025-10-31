import { Module } from '@nestjs/common'
import { TransactionsController } from './api/transactions.controller'
import { DepositMoneyHandler } from './application/deposit-money.handler'
import { GetAccountStatementHandler } from './application/get-account-statement.handler'
import { WithdrawMoneyHandler } from './application/withdraw-money.handler'
import { AccountStatementPrinterToken } from './domain/account-statement-printer'
import { TransactionRepositoryToken } from './domain/transaction.repository'
import { NullAccountStatementPrinter } from './infrastructure/null-account-statement-printer'
import { PrismaTransactionRepository } from './infrastructure/prisma-transaction.repository'

@Module({
  controllers: [TransactionsController],
  providers: [
    DepositMoneyHandler,
    GetAccountStatementHandler,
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
