import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UsersService } from 'src/users/users.service';
import { PasswordService } from './password.service';
import { randomUUID } from 'crypto';
import { LoginDto } from './dto/login.dto';
import { TokenService } from './token.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly passwordService: PasswordService,
        private readonly tokenService: TokenService
    ) {}

    async handleRegister(registerDto: RegisterDto) : Promise<any> {
        const result = await this.userService.findByUsername(registerDto.username);
        if(result){
            throw new ConflictException('User already exists');
        }
        const hashedPassword = await this.passwordService.hashPassword(registerDto.password);
        const newUserId = randomUUID();
        const newUser = await this.userService.create(newUserId, registerDto.username, hashedPassword);
        if(!newUser){
            throw new InternalServerErrorException('Failed to create user');
        }

        return {
            message: 'User registered successfully',
            user: { id: newUser.id, username: newUser.username }
        }
    }

    async handleLogin(loginDto: LoginDto) : Promise<any> {
        const user = await this.userService.findByUsername(loginDto.username);
        if(!user){
            throw new NotFoundException('User not found');
        }

        const isPasswordValid = await this.passwordService.comparePassword(loginDto.password, user.password);
        if(!isPasswordValid){
            throw new BadRequestException('Invalid password');
        }

        const accessToken = this.tokenService.generateAccessToken(user.id, user.username);
        const refreshToken = this.tokenService.generateRefrshToken(user.id);

        return {
            message: 'User logged in successfully',
            data:{
                accessToken, 
                refreshToken,
                user: {id: user.id, username: user.username}
            }
        }


    }
}
