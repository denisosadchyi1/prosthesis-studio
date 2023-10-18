import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../auth/schema/user.schema';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
}
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async getUserById(id: string): Promise<UserData> {
    const user = await this.userModel.findById(id);
    return {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
  async updateUser(
    id: string,
    updateUserDto: Partial<User>,
  ): Promise<UserData> {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
    });

    return {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
}
