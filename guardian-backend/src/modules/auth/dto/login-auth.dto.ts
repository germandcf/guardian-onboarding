import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginAuthDto {
  @ApiProperty({ example: 'demo' })
  @IsString()
  @IsNotEmpty({ message: 'El usuario no puede estar vacío' })
  username: string;

  @ApiProperty({ example: 'demo' })
  @IsString()
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía' })
  password: string;
}
