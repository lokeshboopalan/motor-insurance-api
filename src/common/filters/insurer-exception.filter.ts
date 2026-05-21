import { ExceptionFilter, Catch, ArgumentsHost, Logger } from '@nestjs/common';
import { Response } from 'express';

export class InsurerException extends Error {
  constructor(
    public readonly insurer: string,
    public readonly originalError: any,
    message?: string,
  ) {
    super(message || `Insurer ${insurer} error`);
  }
}

@Catch(InsurerException)
export class InsurerExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(InsurerExceptionFilter.name);

  catch(exception: InsurerException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    this.logger.error(`Insurer ${exception.insurer} failed: ${exception.message}`);
    response.status(200).json({
      success: false,
      insurer: exception.insurer,
      message: exception.message,
      error: exception.originalError,
    });
  }
}
