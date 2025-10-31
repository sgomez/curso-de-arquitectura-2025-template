import { BadRequestException, Body, Controller, Post } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { DepositMoneyCommand } from '../application/deposit-money.command'
import { DepositMoneyHandler } from '../application/deposit-money.handler'
import type { PersistedTransaction } from '../application/transaction.repository'
import { InvalidDepositAmountError } from '../domain/errors/invalid-deposit-amount.error'

class DepositRequestDto {
  amount!: number
}

interface DepositResponse {
  id: number
  amount: number
  type: string
  occurredAt: string
}

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  private readonly handler: DepositMoneyHandler

  constructor(handler: DepositMoneyHandler) {
    this.handler = handler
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
      const persistedTransaction = await this.handler.execute(command)
      return this.mapToResponse(persistedTransaction)
    } catch (error) {
      if (error instanceof InvalidDepositAmountError) {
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
