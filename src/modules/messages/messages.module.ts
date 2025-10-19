import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { InMemoryMessagesRepository } from '../../infrastructure/in-memory/repositories/messages.repository';
@Module({
  providers: [MessagesService, InMemoryMessagesRepository],
  controllers: [MessagesController],
  exports: [MessagesService],
})
export class MessagesModule {}
