import { IsEmail, IsIn, IsOptional, IsString } from 'class-validator';
export class RegisterDto {
  @IsEmail() email!: string;
  @IsString() password!: string;
  @IsOptional()
  @IsIn(['STUDENT','ADMIN'])
  role?: 'STUDENT'|'ADMIN';
}
