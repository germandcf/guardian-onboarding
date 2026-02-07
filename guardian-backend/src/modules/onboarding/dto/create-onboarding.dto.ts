import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateOnboardingDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: '12345678' })
  @IsString()
  @IsNotEmpty({ message: 'El documento es obligatorio' })
  documento: string;

  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail({}, { message: 'El email debe ser válido' })
  email: string;

  // 👇 ESTO ESTABA ROTO EN TU CÓDIGO
  @ApiProperty({ example: 1000 })
  @IsNumber()
  @IsPositive({ message: 'El monto inicial debe ser mayor a cero' })
  montoInicial: number;
}
