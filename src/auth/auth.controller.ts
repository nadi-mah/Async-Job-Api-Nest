import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @HttpCode(201)
    async register(@Body() registerDto: RegisterDto){
        return this.authService.handleRegister(registerDto);

    };
    
    @Post('login')
    async login(@Body() loginDto: LoginDto){
        return this.authService.handleLogin(loginDto);
    }
}
