import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { MessagesModule } from './modules/messages/messages.module';
import { ConfigModule } from './config/config.module';
import { InMemoryProvidersModule } from './infrastructure/in-memory/providers.module';

@Module({
  imports: [ConfigModule, AuthModule, MessagesModule, InMemoryProvidersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
