import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginAuthDto } from './dto/login-auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(datosLogin: LoginAuthDto) {
    // Validate fictitious credentials
    if (datosLogin.username !== 'demo' || datosLogin.password !== 'demo') {
      throw new BadRequestException('Credenciales inválidas');
    }

    const payload = { username: datosLogin.username };

    return {
      mensaje: 'Sesión creada exitosamente',
      usuario: datosLogin.username,
      token: this.jwtService.sign(payload),
    };
  }
}
