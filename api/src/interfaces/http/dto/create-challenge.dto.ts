import { IsEnum, IsInt, IsString, IsArray, Min, IsOptional } from 'class-validator';

export class CreateChallengeDto {
  @IsString() title!: string;
  @IsString() description!: string;
  @IsEnum(['Easy','Medium','Hard'] as any) difficulty!: 'Easy'|'Medium'|'Hard';
  @IsArray() @IsOptional() tags?: string[];
  @IsInt() @Min(1) timeLimit!: number;
  @IsInt() @Min(1) memoryLimit!: number;
  @IsEnum(['draft','published','archived'] as any) status!: 'draft'|'published'|'archived';
}
