import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InMemoryMessagesRepository } from '../../infrastructure/in-memory/repositories/messages.repository';
import { v4 as uuidv4 } from 'uuid';
import { MessageModel } from '../../core/entities/message.model';
@Injectable()
export class MessagesService {
  constructor(private repo: InMemoryMessagesRepository) {}
  async create(userId: string, content: string) {
    const m = new MessageModel(uuidv4(), userId, content, new Date());
    await this.repo.create(m);
    return m;
  }
  async findByUser(userId: string, page = 1, limit = 10) {
    const all = await this.repo.findByUserId(userId);
    const total = all.length;
    const start = (page - 1) * limit;
    const data = all.slice(start, start + limit);
    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async delete(userId: string, id: string) {
    const msg = (await this.repo.findByUserId(userId)).find(
      (obj) => obj.id === id,
    );
    if (!msg) throw new NotFoundException('Message not found');
    if (msg.userId !== userId) throw new ForbiddenException('Not your message');
    await this.repo.delete(id);
    return { success: true, message: 'Message deleted' };
  }
  async update(userId: string, id: string, content: string) {
    const msg = (await this.repo.findByUserId(userId)).find(
      (obj) => obj.id === id,
    );
    if (!msg) throw new NotFoundException('Message not found');
    if (msg.userId !== userId) throw new ForbiddenException('Not your message');
    msg.content = content;
    await this.repo.update(msg);
    return { success: true, message: 'Message updated', data: msg };
  }
}
