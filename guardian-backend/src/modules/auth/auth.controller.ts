import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BadRequestException } from '@nestjs/common';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly servicioAuth: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión' })
  @ApiResponse({ status: 200, description: 'Iniciar sesión exitoso' })
  @ApiResponse({ status: 400, description: 'Credenciales inválidas' })
  login(@Body() solicitudLogin: LoginAuthDto) {
    if (!solicitudLogin.username || !solicitudLogin.password) {
      throw new BadRequestException('Usuario y password son requeridos');
    }

    return this.servicioAuth.login(solicitudLogin);
  }
}
