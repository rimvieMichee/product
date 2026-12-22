import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async findByEmail(email?: string | null) {
    if (!email || !email.trim()) {
      return null;
    }

    return this.repo.findOne({
      where: {
        email: email.trim().toLowerCase(),
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByPhone(phone: string) {
    return this.repo.findOne({ where: { phone } });
  }

  create(data: {
    lastName: string;
    firstName: string;
    phone: string;
    email?: string | null;
    passwordHash: string;
  }) {
    const user = this.repo.create({
      ...data,
      email: data.email?.trim().toLowerCase() || null,
    });

    return this.repo.save(user);
  }
}