import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({ example: '3f0c1d6e-8a52-4b0a-9d5e-1c2f3a4b5c6d', format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Diop' })
  lastName: string;

  @ApiProperty({ example: 'Awa' })
  firstName: string;

  @ApiProperty({ example: '+221771234567' })
  phone: string;

  @ApiProperty({ example: 'awa@example.com' })
  email: string | null;

  @ApiProperty({ example: '2026-01-15T10:30:00.000Z', format: 'date-time' })
  createdAt: Date;
}

export class AuthResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzZjBjMWQ2ZSJ9.signature',
    description: 'JWT à envoyer dans l\'en-tête Authorization: Bearer <token>',
  })
  accessToken: string;

  @ApiProperty({ example: 'Bearer' })
  tokenType: string;

  @ApiProperty({ example: 3600, description: 'Durée de validité du token en secondes' })
  expiresIn: number;

  @ApiProperty({ type: UserDto })
  user: UserDto;
}
