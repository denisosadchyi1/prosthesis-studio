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
import { updateDto, updatePasswordDto } from './dto/update.dto';
@Controller('api/user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('/:id')
  async getUser(@Param('id') id: string, @Res() res: Response) {
    const user = await this.userService.getUserById(id);

    res.json(user);
  }
  @Get('/:id/role')
  async getRole(@Param('id') id: string, @Res() res: Response) {
    const role = (await this.userService.getUserById(id)).role;

    res.json(role);
  }
  @Patch('/:id')
  async updateUser(
    @Body() updateUserDto: updateDto,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const message = await this.userService.updateUser(id, updateUserDto);

    res.json(message);
  }
  @Delete('/:id')
  async deleteUser(@Param('id') id: string, @Res() res: Response) {
    await this.userService.deleteUser(id);

    res.json({ message: 'User deleted successfully' });
  }

  @Patch('password/:id')
  async updateUserPassword(
    @Body() updatePasswordBody: updatePasswordDto,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const message = await this.userService.updatePassword(
      id,
      updatePasswordBody,
    );

    res.json(message);
  }
}
