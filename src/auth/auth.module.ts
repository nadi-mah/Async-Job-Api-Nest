import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { PasswordService } from './password.service';
import { TokenService } from './token.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: false}),
    UsersModule, 
    ConfigModule
  ],
  controllers: [AuthController],
  providers: [AuthService, PasswordService, TokenService]
})
export class AuthModule {}
