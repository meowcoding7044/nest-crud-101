export class MessageModel {
  constructor(
    public id: string,
    public userId: string,
    public content: string,
    public createdAt: Date = new Date(),
  ){}
}
