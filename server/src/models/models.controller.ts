import { Controller, Body, Post, Res, Get, Param } from '@nestjs/common';
import { Response } from 'express';
import { CreateModelDto } from './dto/createModel.dto';
import { ModelsService } from './models.service';
@Controller('api/models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Post('/create')
  async signUp(@Body() data: CreateModelDto, @Res() res: Response) {
    const message = await this.modelsService.createModel(data);

    res.json({ message });
  }
  @Get('/:userId/:modelId/:customModelId')
  async updateUserPassword(
    @Param('userId') userId: string,
    @Param('modelId') modelId: string,
    @Param('customModelId') customModelId: string,
    @Res() res: Response,
  ) {
    const data = {
      userId,
      modelId,
      customModelId,
    };

    const model = await this.modelsService.getModelById(data);

    res.json(model);
  }
}
