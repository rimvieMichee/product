import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { User } from '../users/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { AuthResponseDto } from './dto/auth-response.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

export const TOKEN_TTL_SECONDS = 3600;

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

async register(dto: RegisterDto): Promise<AuthResponseDto> {
  // Vérification de l'email uniquement s'il est renseigné
  const email = dto.email?.trim().toLowerCase() || null;

  if (email && await this.users.findByEmail(email)) {
    throw new ConflictException(
      'Un compte existe déjà avec cet e-mail',
    );
  }

  // Vérification du téléphone
  if (await this.users.findByPhone(dto.phone)) {
    throw new ConflictException(
      'Un compte existe déjà avec ce numéro de téléphone',
    );
  }

  const passwordHash = await bcrypt.hash(dto.password, 10);

  const user = await this.users.create({
    lastName: dto.lastName,
    firstName: dto.firstName,
    phone: dto.phone,
    email,
    passwordHash,
  });

  return this.buildResponse(user);
}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.users.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('E-mail ou mot de passe incorrect');
    }
    return this.buildResponse(user);
  }

private async buildResponse(user: User): Promise<AuthResponseDto> {
  const accessToken = await this.jwt.signAsync({
    sub: user.id,
    phone: user.phone,
    ...(user.email && { email: user.email }),
  });

  return {
    accessToken,
    tokenType: 'Bearer',
    expiresIn: TOKEN_TTL_SECONDS,
    user: {
      id: user.id,
      lastName: user.lastName,
      firstName: user.firstName,
      phone: user.phone,
      email: user.email,
      createdAt: user.createdAt,
    },
  };
}
}
