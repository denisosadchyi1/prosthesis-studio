import { Injectable } from '@nestjs/common';
import { CreateModelDto } from './dto/createModel.dto';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';
import { FileService } from 'src/file/file.service';
// import { v4 as uuidv4 } from 'uuid';

export interface AuthResponse {
  email: string;
  lastName: string;
  firstName: string;
  token: string;
  userId: string;
}

@Injectable()
export class ModelsService {
  constructor(
    private readonly amazonS3Service: AmazonS3Service,
    private readonly fileService: FileService,
  ) {}
  async create(data: CreateModelDto): Promise<any> {
    const filePath = await this.fileService.createFile(data.model);
    const userId = data.userId;
    const modelId = data.model.modelId;

    if (filePath.length)
      await this.amazonS3Service.upload(filePath, userId, modelId);

    console.log(filePath);

    console.log(data);
  }
}
