import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { AmazonModule } from './amazon/amazon-s3.module';
import { FileModule } from './file/file.module';
import { ModelsModule } from './models/models.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    FileModule,
    AmazonModule,
    ModelsModule,
    UserModule,
    MongooseModule.forRoot(
      'mongodb+srv://***REMOVED***',
    ),
  ],
})
export class AppModule {}
