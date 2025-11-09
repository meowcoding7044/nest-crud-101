export type Role = 'user' | 'admin';
export class UserModel {
  constructor(
    public id: string,
    public email: string,
    public passwordHash: string,
    public roles: Role[] = ['user'],
    public createdAt: Date = new Date(),
  ){}
}
