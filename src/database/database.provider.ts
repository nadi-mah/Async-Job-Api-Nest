import { Provider } from "@nestjs/common";
import { Pool } from "pg";

export const PG_CONNECTION = 'PG_CONNECTION';

export const databaseProviders: Provider[] = [
    {
        provide: PG_CONNECTION,
        useFactory: () => {
            return new Pool({
                connectionString: 'postgresql://async_user:1234@localhost:5432/async_job_api'
            })
        }
    }
]