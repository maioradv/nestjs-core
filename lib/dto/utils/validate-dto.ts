import { BadRequestException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export async function validateDto<T extends object>(
  cls: new () => T,
  plain: object,
): Promise<T> {
  const dto = plainToInstance(cls, plain);
  const errors = await validate(dto);
  if (errors.length) throw new BadRequestException(errors);
  return dto;
}
