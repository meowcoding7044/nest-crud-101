import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
  Request,
  Delete,
  Param,
  Patch,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dtos/create-message.dto';
import { UpdateMessageDto } from './dtos/update-message.dto';

@Controller('messages')
export class MessagesController {
  constructor(private svc: MessagesService) {}
  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Request() req: any, @Body() dto: CreateMessageDto) {
    return this.svc.create(req.user.userId, dto.content);
  }
  @UseGuards(AuthGuard('jwt'))
  @Get()
  async list(
    @Request() req: any,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.svc.findByUser(req.user.userId, Number(page), Number(limit));
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async deleteMsg(@Request() req: any, @Param('id') id: string) {
    return this.svc.delete(req.user.userId, id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  async update(
    @Request() req: any,
    @Param('id') id: string,
    @Body() dto: UpdateMessageDto,
  ) {
    return this.svc.update(req.user.userId, id, dto.content);
  }
}
