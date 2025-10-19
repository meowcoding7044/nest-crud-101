import { Module } from '@nestjs/common';
import { InMemoryUsersRepository } from './repositories/users.repository';
import { InMemoryMessagesRepository } from './repositories/messages.repository';
import { InMemoryRefreshTokenStore } from './refresh-token.store';
@Module({
  providers: [
    InMemoryUsersRepository,
    InMemoryMessagesRepository,
    InMemoryRefreshTokenStore,
  ],
  exports: [
    InMemoryUsersRepository,
    InMemoryMessagesRepository,
    InMemoryRefreshTokenStore,
  ],
})
export class InMemoryProvidersModule {}
