import { ExceptionFilter, Catch, ArgumentsHost, HttpException, BadRequestException } from '@nestjs/common';
import { GqlContextType } from '@nestjs/graphql';
import { McpContextType } from '@nestjs/mcp';
import { Request, Response } from 'express';
import { ValidationException } from '../errors/validation.error';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    if(host.getType<GqlContextType>() === 'graphql') {
      return exception;
    }
    if(host.getType<McpContextType>() === 'mcp') return;
    
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
   
    response
      .status(status)
      .send(exception['response']);
  }
}