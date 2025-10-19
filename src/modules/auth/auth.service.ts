import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { InMemoryUsersRepository } from '../../infrastructure/in-memory/repositories/users.repository';
import { InMemoryRefreshTokenStore } from '../../infrastructure/in-memory/refresh-token.store';
import { ConfigService } from '../../config/config.service';
import { UserModel } from '../../core/entities/user.model';
@Injectable()
export class AuthService {
  constructor(
    private usersRepo: InMemoryUsersRepository,
    private refreshStore: InMemoryRefreshTokenStore,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}
  finds() {
    return this.usersRepo.finds();
  }
  async register(username: string, password: string) {
    const existing = await this.usersRepo.findByUsername(username);
    if (existing) throw new BadRequestException('username taken');
    const hash = await bcrypt.hash(password, 10);
    const user = new UserModel(uuidv4(), username, hash);
    await this.usersRepo.create(user);
    return { id: user.id, username: user.username };
  }
  async login(username: string, password: string) {
    const user = await this.usersRepo.findByUsername(username);
    if (!user) throw new BadRequestException('invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new BadRequestException('invalid credentials');
    const payload = {
      sub: user.id,
      username: user.username,
      roles: user.roles,
    };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get('JWT_SECRET'),
      expiresIn: parseInt(this.config.get('JWT_EXPIRATION') ?? '3600', 10),
    });
    const refresh = uuidv4();
    await this.refreshStore.save(refresh, user.id);
    return { accessToken, refreshToken: refresh };
  }
  async refresh(refreshToken: string) {
    const owner = await this.refreshStore.findOwner(refreshToken);
    if (!owner) throw new BadRequestException('invalid refresh token');
    const user = await this.usersRepo.findById(owner);
    if (!user) throw new BadRequestException('user not found');
    await this.refreshStore.revoke(refreshToken);
    const newRefresh = uuidv4();
    await this.refreshStore.save(newRefresh, user.id);
    const payload = {
      sub: user.id,
      username: user.username,
      roles: user.roles,
    };
    const accessToken = this.jwtService.signAsync(payload, {
      secret: this.config.get('JWT_SECRET'),
      expiresIn: parseInt(this.config.get('JWT_EXPIRATION') ?? '3600', 10),
    });
    return { accessToken, refreshToken: newRefresh };
  }
}
