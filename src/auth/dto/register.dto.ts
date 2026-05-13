import { IsString, IsNotEmpty, MinLength, MaxLength } from "class-validator";

export class RegisterDto {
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