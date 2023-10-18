import {
  Controller,
  Get,
  Patch,
  Param,
  Res,
  Body,
  Delete,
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

    res.json(user);
  }
  @Patch('/:id')
  async updateUser(
    @Body() updateUserDto: updateDto,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const user = await this.userService.updateUser(id, updateUserDto);

    res.json(user);
  }
  @Delete('/:id')
  async deleteUser(@Param('id') id: string, @Res() res: Response) {
    await this.userService.deleteUser(id);

    res.json({ message: 'User deleted successfully' });
  }
}
