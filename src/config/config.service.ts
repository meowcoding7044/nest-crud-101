import { Injectable } from '@nestjs/common';
import * as dotenv from 'dotenv';
dotenv.config();
@Injectable()
export class ConfigService {
  get(key: string, fallback?: string) {
    return process.env[key] ?? fallback;
  }
  getNumber(key:string, fallback?:number){
    const v = process.env[key];
    if(!v) return fallback;
    return Number(v);
  }
}
