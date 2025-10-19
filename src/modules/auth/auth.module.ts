import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { ConfigService } from '../../config/config.service';
import { InMemoryUsersRepository } from '../../infrastructure/in-memory/repositories/users.repository';
import { InMemoryRefreshTokenStore } from '../../infrastructure/in-memory/refresh-token.store';
@Module({
  imports: [JwtModule.register({})],
  providers: [
    AuthService,
    JwtStrategy,
    ConfigService,
    InMemoryUsersRepository,
    InMemoryRefreshTokenStore,
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
