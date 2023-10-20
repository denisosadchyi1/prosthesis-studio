import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';

@Injectable()
export class FileService {
  async createFile(data: any) {
    const outputDirectory = 'data';
    try {
      const filename = `${uuidv4()}.json`;
      const filePath = path.join(outputDirectory, filename);

      try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
          if (err) throw err;
          console.log('The file has been saved!');
        });
        return filePath;
      } catch (error) {
        throw new Error('Error creating the file');
      }
    } catch (err) {
      throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
