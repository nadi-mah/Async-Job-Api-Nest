import { Provider } from "@nestjs/common";
import { Pool } from "pg";
import { ConfigService } from "@nestjs/config";

export const PG_CONNECTION = 'PG_CONNECTION';

export const databaseProviders: Provider[] = [
    {
        provide: PG_CONNECTION,
        useFactory: (configService: ConfigService) => {
            const connectionString = configService.get<string>('DATABASE_URL');
            return new Pool({
                connectionString: connectionString
            })
        },
        inject: [ConfigService]
    }
]