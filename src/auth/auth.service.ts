import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcrypt'
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UsersService) {}

    async handleRegister(registerDto: RegisterDto) : Promise<any> {
        const result = await this.userService.findByUsername(registerDto.username);
        if(result){
            throw new ConflictException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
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
}
