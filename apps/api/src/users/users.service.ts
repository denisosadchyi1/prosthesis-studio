import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { UpdateProfileInput } from '@prosthesis/shared';
import { Model } from 'mongoose';
import { User, type UserRecord } from './user.schema';

export interface NewUser {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
}

/** Data access for users; password and session rules live in AuthService. */
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly users: Model<User>) {}

  findById(id: string): Promise<UserRecord | null> {
    return this.users.findById(id).lean<UserRecord>().exec();
  }

  findByEmail(email: string): Promise<UserRecord | null> {
    return this.users.findOne({ email }).lean<UserRecord>().exec();
  }

  async emailExists(email: string): Promise<boolean> {
    return (await this.users.exists({ email })) !== null;
  }

  async create(input: NewUser): Promise<UserRecord> {
    const user = await this.users.create(input);
    return user.toObject<UserRecord>();
  }

  updateProfile(id: string, input: UpdateProfileInput): Promise<UserRecord | null> {
    return this.users
      .findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true })
      .lean<UserRecord>()
      .exec();
  }

  /** Stores a new hash and bumps the session version in one atomic update. */
  replacePassword(id: string, passwordHash: string): Promise<UserRecord | null> {
    return this.users
      .findByIdAndUpdate(id, { $set: { passwordHash }, $inc: { sessionVersion: 1 } }, { new: true })
      .lean<UserRecord>()
      .exec();
  }

  async delete(id: string): Promise<void> {
    await this.users.deleteOne({ _id: id }).exec();
  }
}
