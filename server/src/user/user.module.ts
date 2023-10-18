import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserClassSchema } from '../auth/schema/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserClassSchema }]),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
