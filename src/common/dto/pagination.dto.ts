import { IsOptional, Min, IsPositive } from 'class-validator';
export class PaginationQueryDto {
  @IsOptional() @Min(1) page?: number = 1;
  @IsOptional() @IsPositive() limit?: number = 10;
}
