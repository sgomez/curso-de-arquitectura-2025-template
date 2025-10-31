import { BadRequestException, Body, Controller, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { DepositMoneyCommand } from '../application/deposit-money.command'
import { DepositMoneyHandler } from '../application/deposit-money.handler'
import type { PersistedTransaction } from '../application/transaction.repository'
import { WithdrawMoneyCommand } from '../application/withdraw-money.command'
import { WithdrawMoneyHandler } from '../application/withdraw-money.handler'
import { InsufficientFundsError } from '../domain/errors/insufficient-funds.error'
import { InvalidDepositAmountError } from '../domain/errors/invalid-deposit-amount.error'
import { InvalidWithdrawalAmountError } from '../domain/errors/invalid-withdrawal-amount.error'

class DepositRequestDto {
  amount!: number
}

class WithdrawRequestDto {
  amount!: number
}

interface DepositResponse {
  id: number
  amount: number
  type: string
  occurredAt: string
}

type WithdrawResponse = DepositResponse

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  private readonly depositHandler: DepositMoneyHandler
  private readonly withdrawHandler: WithdrawMoneyHandler

  constructor(
    depositHandler: DepositMoneyHandler,
    withdrawHandler: WithdrawMoneyHandler
  ) {
    this.depositHandler = depositHandler
    this.withdrawHandler = withdrawHandler
  }

  @Post('deposit')
  @ApiOperation({ summary: 'Register a deposit transaction' })
  @ApiResponse({
    status: 201,
    description: 'Deposit stored successfully',
  })
  async deposit(@Body() body: DepositRequestDto): Promise<DepositResponse> {
    if (body === undefined) {
      throw new BadRequestException('Request body is required')
    }

    if (body.amount === undefined || body.amount === null) {
      throw new BadRequestException('Amount is required')
    }

    if (!Number.isInteger(body.amount) || body.amount <= 0) {
      throw new BadRequestException('Amount must be a positive integer')
    }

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
    if (body === undefined) {
      throw new BadRequestException('Request body is required')
    }

    if (body.amount === undefined || body.amount === null) {
      throw new BadRequestException('Amount is required')
    }

    if (!Number.isInteger(body.amount) || body.amount <= 0) {
      throw new BadRequestException('Amount must be a positive integer')
    }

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

  private mapToResponse(transaction: PersistedTransaction): DepositResponse {
    return {
      id: transaction.id,
      amount: transaction.amount,
      type: transaction.type,
      occurredAt: transaction.occurredAt.toISOString(),
    }
  }
}
