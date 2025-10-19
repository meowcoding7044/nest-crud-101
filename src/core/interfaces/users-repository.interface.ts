import { UserModel } from '../entities/user.model';
export interface IUsersRepository {
  create(user: UserModel): Promise<void>;
  findByUsername(username: string): Promise<UserModel | null>;
  findById(id: string): Promise<UserModel | null>;
}
