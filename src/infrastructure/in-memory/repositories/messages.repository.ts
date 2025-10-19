import { Injectable } from '@nestjs/common';
import { IMessagesRepository } from '../../../core/interfaces/messages-repository.interface';
import { MessageModel } from '../../../core/entities/message.model';
@Injectable()
export class InMemoryMessagesRepository implements IMessagesRepository {
  private messages: MessageModel[] = [];

  async create(m: MessageModel): Promise<void> {
    this.messages.unshift(m);
  }
  async findByUserId(userId: string): Promise<MessageModel[]> {
    return this.messages
      .filter((m) => m.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  async delete(id: string) {
    const idx = this.messages.findIndex((m) => m.id === id);
    if (idx >= 0) return this.messages.splice(idx, 1);
  }
  async update(entity: MessageModel): Promise<MessageModel | null> {
    const index = this.messages.findIndex((m) => m.id === entity.id);
    if (index >= 0) return (this.messages[index] = entity);
    return null;
  }
}
