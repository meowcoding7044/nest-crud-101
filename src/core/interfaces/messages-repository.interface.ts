import { MessageModel } from '../entities/message.model';
export interface IMessagesRepository {
  create(m: MessageModel): Promise<void>;
  findByUserId(userId: string): Promise<MessageModel[]>;
  delete(id: string);
  update(entity: MessageModel): Promise<MessageModel|null>;
}
