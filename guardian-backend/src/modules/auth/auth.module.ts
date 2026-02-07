import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config'; // 👈 1. Importa esto
import { JwtStrategy } from './jwt.strategy'; // (Asegúrate que esté importado)

@Module({
  imports: [
    ConfigModule, // 👈 2. ¡AGRÉGALO AQUÍ! Esto soluciona el error.
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'CLAVE',
      signOptions: { expiresIn: '5m' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [PassportModule, JwtStrategy],
})
export class AuthModule {}
