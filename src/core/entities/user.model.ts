export type Role = 'user' | 'admin';
export class UserModel {
  constructor(
    public id: string,
    public username: string,
    public passwordHash: string,
    public roles: Role[] = ['user'],
    public createdAt: Date = new Date(),
  ){}
}
