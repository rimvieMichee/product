import { ApiProperty } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: 400, description: 'Code HTTP' })
  statusCode: number;

  @ApiProperty({
    example: ['email must be an email'],
    description: 'Message d\'erreur, ou liste de messages pour une erreur de validation',
    oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
  })
  message: string | string[];

  @ApiProperty({ example: 'Bad Request', description: 'Libellé du code HTTP' })
  error: string;
}
