import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/error-response.dto.js';
import { AuthService } from './auth.service.js';
import { AuthResponseDto } from './dto/auth-response.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Créer un compte',
    description: 'Crée un utilisateur et renvoie directement un token : pas besoin d\'appeler /auth/login ensuite.',
  })
  @ApiCreatedResponse({ type: AuthResponseDto, description: 'Compte créé' })
  @ApiBadRequestResponse({ type: ErrorResponseDto, description: 'Données invalides (e-mail mal formé, mot de passe < 8 caractères…)' })
  @ApiConflictResponse({ type: ErrorResponseDto, description: 'Un compte existe déjà avec cet e-mail' })
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Se connecter', description: 'Vérifie les identifiants et renvoie un token JWT valable 1 heure.' })
  @ApiOkResponse({ type: AuthResponseDto, description: 'Connexion réussie' })
  @ApiBadRequestResponse({ type: ErrorResponseDto, description: 'Données invalides' })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto, description: 'E-mail ou mot de passe incorrect' })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }
}
