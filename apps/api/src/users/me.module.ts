import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { DesignsModule } from '../designs/designs.module';
import { MeController } from './me.controller';
import { UsersModule } from './users.module';

/** The signed-in user's account: profile, password and deletion (which spans users and designs). */
@Module({
  imports: [UsersModule, AuthModule, DesignsModule],
  controllers: [MeController],
})
export class MeModule {}
