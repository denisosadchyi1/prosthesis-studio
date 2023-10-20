import { Controller, Body, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { CreateModelDto } from './dto/createModel.dto';
import { ModelsService } from './models.service';
@Controller('api/models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Post('/create')
  async signUp(@Body() data: CreateModelDto, @Res() res: Response) {
    await this.modelsService.create(data);

    res.json('created');
  }
}
