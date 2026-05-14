import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService: ConfigService){
    console.log('Direct process.env.DATABASE_URL:', process.env.DATABASE_URL);
    console.log('ConfigService get:', this.configService.get('DATABASE_URL'));
  }
  getHello(): string {
    return 'Hello World!';
  }
}
