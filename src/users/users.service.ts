import { Injectable } from '@nestjs/common';
import { UserRepository } from './users.repository';

@Injectable()
export class UsersService {
    constructor(private readonly userRepository : UserRepository) {}

    async create(id:string, username: string, hashedPassword: string): Promise<any>{
        const result = await this.userRepository.createUser(id, username, hashedPassword);
        return result;
    }

    async findById(userId : string): Promise<any>{
        const result = await this.userRepository.findUserById(userId);
        return result;
    }

    async findByUsername(username: string): Promise<any>{
        const result = await this.userRepository.findUserByUsername(username);
        return result;
    }
}
