import { IsEmail, IsNotEmpty, IsOptional, Length } from 'class-validator';
export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @Length(6, 20)
  password: string;

  @IsOptional()
  avatar: string;
}
