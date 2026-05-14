import { Injectable } from "@nestjs/common";
import jwt from 'jsonwebtoken';
import { ConfigService } from "@nestjs/config";

@Injectable()
export class TokenService {
    constructor(private readonly configService: ConfigService) {}

    generateAccessToken(id: string, username: string): string {
        return jwt.sign(
            {userId: id, username: username},
            this.configService.get<string>('ACCESS_TOKEN_SECRET'),
            {expiresIn: '1d'}

        );
    }

    generateRefrshToken(id: string): string {
        return jwt.sign(
            {userId: id}, 
            this.configService.get<string>('REFRESH_TOKEN_SECRET'),
            {expiresIn: '7d'}
        );
    }
}