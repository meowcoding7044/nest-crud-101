import { Injectable } from '@nestjs/common';
import { IUsersRepository } from '../../../core/interfaces/users-repository.interface';
import { UserModel } from '../../../core/entities/user.model';
@Injectable()
export class InMemoryUsersRepository implements IUsersRepository {
  private users = new Map<string, UserModel>();
  async create(user: UserModel): Promise<void> {
    this.users.set(user.id, user);
  }
  async findByUsername(username: string): Promise<UserModel | null> {
    for (const u of this.users.values()) if (u.username === username) return u;
    return null;
  }
  async findById(id: string): Promise<UserModel | null> {
    return this.users.get(id) ?? null;
  }
  async finds(): Promise<any | null> {
    const arrayOfObjects = Array.from(this.users).map(([id, data]) => ({
      ...data,
    }));
    return arrayOfObjects ?? null;
  }
}
