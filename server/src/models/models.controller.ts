import {
  Controller,
  Body,
  Post,
  Res,
  Get,
  Param,
  Delete,
} from '@nestjs/common';
import { Response } from 'express';
import { CreateModelDto, DeleteModelDto } from './dto/createModel.dto';
import { ModelsService } from './models.service';
@Controller('api/models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Post('/create')
  async createModel(@Body() data: CreateModelDto, @Res() res: Response) {
    const message = await this.modelsService.createModel(data);

    res.json({ message });
  }
  @Get('/:userId/:modelId/:customModelId')
  async getModel(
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
  @Get('/:userId')
  async getUserModels(@Param('userId') userId: string, @Res() res: Response) {
    const models = await this.modelsService.getAllUserModels(userId);

    res.json(models);
  }
  @Delete('/delete')
  async deleteModel(@Body() data: DeleteModelDto, @Res() res: Response) {
    const message = await this.modelsService.deleteModel(data);

    res.json({ message: message });
  }
}
