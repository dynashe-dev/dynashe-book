import { IsString, IsInt, IsOptional, IsBoolean } from 'class-validator';

export class CreateBookDto {

    
    @IsString()
    title!: string;

    @IsString()
    author!: string;

    @IsString()
    genre!: string;

    @IsInt()
    year!: number;

    @IsOptional()
    @IsBoolean()
    available?: boolean;
  
}