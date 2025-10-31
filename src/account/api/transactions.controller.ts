import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common'
import {
  ApiOperation,
  ApiProperty,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, Min } from 'class-validator'
import { DepositMoneyCommand } from '../application/deposit-money.command'
import { DepositMoneyHandler } from '../application/deposit-money.handler'
import { GetAccountStatementHandler } from '../application/get-account-statement.handler'
import { WithdrawMoneyCommand } from '../application/withdraw-money.command'
import { WithdrawMoneyHandler } from '../application/withdraw-money.handler'
import { InsufficientFundsError } from '../domain/errors/insufficient-funds.error'
import { InvalidDepositAmountError } from '../domain/errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from '../domain/errors/invalid-withdrawal-amount.error'
import { Transaction } from '../domain/transaction'

class AmountDto {
  @ApiProperty({ example: 500, minimum: 1 })
  @Type(() => Number)
  @IsInt({ message: 'Amount must be a positive integer' })
  @Min(1, { message: 'Amount must be a positive integer' })
  amount!: number
}

class DepositRequestDto extends AmountDto {}

class WithdrawRequestDto extends AmountDto {}

interface DepositResponse {
  id: number
  amount: number
  type: string
  occurredAt: string
}

type WithdrawResponse = DepositResponse

interface StatementResponse {
  date: string
  amount: number
  type: 'DEPOSIT' | 'WITHDRAWAL'
  balance: number
}

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  private readonly depositHandler: DepositMoneyHandler
  private readonly withdrawHandler: WithdrawMoneyHandler
  private readonly statementHandler: GetAccountStatementHandler

  constructor(
    depositHandler: DepositMoneyHandler,
    withdrawHandler: WithdrawMoneyHandler,
    statementHandler: GetAccountStatementHandler
  ) {
    this.depositHandler = depositHandler
    this.withdrawHandler = withdrawHandler
    this.statementHandler = statementHandler
  }

  @Post('deposit')
  @ApiOperation({ summary: 'Register a deposit transaction' })
  @ApiResponse({
    status: 201,
    description: 'Deposit stored successfully',
  })
  async deposit(@Body() body: DepositRequestDto): Promise<DepositResponse> {
    const command = new DepositMoneyCommand(body.amount)

    try {
      const persistedTransaction = await this.depositHandler.execute(command)
      return this.mapToResponse(persistedTransaction)
    } catch (error) {
      if (error instanceof InvalidDepositAmountError) {
        throw new BadRequestException(error.message)
      }

      throw error
    }
  }

  @Post('withdraw')
  @ApiOperation({ summary: 'Register a withdrawal transaction' })
  @ApiResponse({
    status: 201,
    description: 'Withdrawal stored successfully',
  })
  async withdraw(@Body() body: WithdrawRequestDto): Promise<WithdrawResponse> {
    const command = new WithdrawMoneyCommand(body.amount)

    try {
      const transaction = await this.withdrawHandler.execute(command)
      return this.mapToResponse(transaction)
    } catch (error) {
      if (error instanceof InvalidWithdrawalAmountError) {
        throw new BadRequestException(error.message)
      }

      if (error instanceof InsufficientFundsError) {
        throw new BadRequestException(error.message)
      }

      throw error
    }
  }

  @Get('statement')
  @ApiOperation({ summary: 'Return the account statement' })
  @ApiResponse({ status: 200, description: 'Statement generated successfully' })
  async statement(): Promise<StatementResponse[]> {
    const statement = await this.statementHandler.execute()

    return statement.map((line) => ({
      date: line.occurredAt.toISOString(),
      amount: line.amount,
      type: line.type,
      balance: line.balance,
    }))
  }

  private mapToResponse(transaction: Transaction): DepositResponse {
    const id = transaction.id

    if (id === undefined) {
      throw new Error('Persisted transaction is missing id')
    }

    return {
      id,
      amount: transaction.amount,
      type: transaction.type,
      occurredAt: transaction.occurredAt.toISOString(),
    }
  }
}
