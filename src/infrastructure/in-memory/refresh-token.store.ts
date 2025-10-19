import { Injectable } from '@nestjs/common';
@Injectable()
export class InMemoryRefreshTokenStore {
  private store = new Map<string, string>(); // refreshToken -> userId
  async save(token: string, userId: string) {
    this.store.set(token, userId);
  }
  async revoke(token: string) {
    this.store.delete(token);
  }
  async findOwner(token: string) {
    return this.store.get(token) ?? null;
  }
}
