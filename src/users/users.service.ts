import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email: email.toLowerCase() } });
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByPhone(phone: string) {
    return this.repo.findOne({ where: { phone } });
  }

  create(data: { lastName: string; firstName: string; phone: string; email: string; passwordHash: string }) {
    return this.repo.save(this.repo.create({ ...data, email: data.email.toLowerCase() }));
  }
}
