import {
  Controller,
  Get,
  Patch,
  NotFoundException,
  Param,
  Res,
  Body,
} from '@nestjs/common';
import { Response } from 'express';
import { UserService } from './user.service';
import { updateDto } from './dto/update.dto';
@Controller('api/users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('/:id')
  async getUser(@Param('id') id: string, @Res() res: Response) {
    const user = await this.userService.getUserById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    res.json(user);
  }
  @Patch('/:id')
  async updateUser(
    @Body() updateUserDto: updateDto,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const user = await this.userService.updateUser(id, updateUserDto);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    res.json(user);
  }
}
