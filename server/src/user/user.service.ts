import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../auth/schema/user.schema';
import * as bcrypt from 'bcryptjs';
import { updatePasswordDto } from './dto/update.dto';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async getUserById(id: string): Promise<UserData> {
    const user = await this.userModel.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    };
  }
  async updateUser(
    id: string,
    updateUserDto: Partial<User>,
  ): Promise<{ message: string }> {
    await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
    });

    return {
      message: 'Updated successfully',
    };
  }

  async deleteUser(id: string): Promise<User | null> {
    const deletedUser = await this.userModel.findByIdAndRemove(id);

    if (!deletedUser) {
      throw new NotFoundException('User not found');
    }

    return deletedUser;
  }

  async updatePassword(
    id: string,
    updatePasswordBody: updatePasswordDto,
  ): Promise<{ message: string }> {
    const user = await this.userModel.findById(id);

    const oldPasswordIsMatch = await bcrypt.compare(
      updatePasswordBody.oldPassword,
      user.password,
    );

    if (!oldPasswordIsMatch) {
      throw new UnauthorizedException('Invalid password');
    }

    const hashNewPassword = await bcrypt.hash(
      updatePasswordBody.newPassword,
      10,
    );

    await this.userModel.findByIdAndUpdate(
      id,
      { password: hashNewPassword },
      { new: true },
    );

    return {
      message: 'Updated successfully',
    };
  }
}
