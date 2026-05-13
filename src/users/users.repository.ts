import { Inject, Injectable } from "@nestjs/common";
import { Pool } from "pg";

@Injectable()
export class UserRepository {
    constructor(@Inject('PG_CONNECTION') private pool: Pool) {}

    async findUserById(userId: string) : Promise<Object>{
        const result = await this.pool.query(
            `SELECT * FROM users WHERE id = $1`,
            [userId]
        );
        return result.rows[0];
    }

    async findUserByUsername(username : string) : Promise<Object>{
        const result = await this.pool.query(
            `SELECT * FROM users WHERE username = $1`,
            [username]
        );
        return result.rows[0];
    }

    async createUser(id: string, username: string, hashedPassword: string) : Promise<Object>{
        const result = await this.pool.query(
            `INSERT INTO users (id, username, password, created_at, updated_at) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [id, username, hashedPassword, new Date(), new Date()]
        );
        return result.rows[0];
    }
}