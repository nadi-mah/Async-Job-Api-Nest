import { IsString, IsNotEmpty, MinLength, MaxLength } from "class-validator";

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(20)
    readonly username: string;
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(20)
    readonly password: string;
}