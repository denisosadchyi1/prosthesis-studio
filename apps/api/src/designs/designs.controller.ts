import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Res,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiCookieAuth,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiPayloadTooLargeResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  THUMBNAIL_MAX_BYTES,
  createDesignSchema,
  listDesignsQuerySchema,
  updateDesignSchema,
  type CreateDesignInput,
  type DesignDto,
  type DesignSummaryDto,
  type ListDesignsQuery,
  type PageDto,
  type UpdateDesignInput,
} from '@prosthesis/shared';
import type { Response } from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { SESSION_COOKIE } from '../auth/session.service';
import { CurrentUser } from '../common/current-user.decorator';
import { ParseObjectIdPipe } from '../common/parse-object-id.pipe';
import { ApiZodBody } from '../common/swagger';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import type { UserRecord } from '../users/user.schema';
import { toDesignDto, toDesignSummaryDto } from './design.schema';
import { DesignsService } from './designs.service';
import { detectImageType } from './image-type';

@ApiTags('designs')
@ApiCookieAuth(SESSION_COOKIE)
@UseGuards(AuthGuard)
@Controller('designs')
export class DesignsController {
  constructor(private readonly designs: DesignsService) {}

  @Get()
  async list(
    @CurrentUser() user: UserRecord,
    @Query(new ZodValidationPipe(listDesignsQuerySchema)) query: ListDesignsQuery,
  ): Promise<PageDto<DesignSummaryDto>> {
    const page = await this.designs.list(user._id.toString(), query);
    return { ...page, items: page.items.map(toDesignSummaryDto) };
  }

  @Post()
  @ApiZodBody(createDesignSchema)
  async create(
    @CurrentUser() user: UserRecord,
    @Body(new ZodValidationPipe(createDesignSchema)) body: CreateDesignInput,
  ): Promise<DesignDto> {
    return toDesignDto(await this.designs.create(user._id.toString(), body));
  }

  @Get(':id')
  @ApiNotFoundResponse({ description: 'No such design for the signed-in user.' })
  async get(
    @CurrentUser() user: UserRecord,
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<DesignDto> {
    return toDesignDto(await this.designs.get(user._id.toString(), id));
  }

  @Patch(':id')
  @ApiZodBody(updateDesignSchema)
  async update(
    @CurrentUser() user: UserRecord,
    @Param('id', ParseObjectIdPipe) id: string,
    @Body(new ZodValidationPipe(updateDesignSchema)) body: UpdateDesignInput,
  ): Promise<DesignDto> {
    return toDesignDto(await this.designs.update(user._id.toString(), id, body));
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'The design and its thumbnail are deleted.' })
  async remove(
    @CurrentUser() user: UserRecord,
    @Param('id', ParseObjectIdPipe) id: string,
  ): Promise<void> {
    await this.designs.remove(user._id.toString(), id);
  }

  @Put(':id/thumbnail')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: THUMBNAIL_MAX_BYTES, files: 1 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @ApiNoContentResponse({ description: 'Thumbnail stored.' })
  @ApiPayloadTooLargeResponse({ description: `Larger than ${THUMBNAIL_MAX_BYTES} bytes.` })
  async uploadThumbnail(
    @CurrentUser() user: UserRecord,
    @Param('id', ParseObjectIdPipe) id: string,
    @UploadedFile() file: Express.Multer.File | undefined,
  ): Promise<void> {
    if (!file) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Attach the image in the "file" field',
        issues: [{ path: 'file', message: 'Required' }],
      });
    }

    const contentType = detectImageType(file.buffer);
    if (!contentType) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Upload a WebP, PNG or JPEG image',
        issues: [{ path: 'file', message: 'Unsupported image format' }],
      });
    }

    await this.designs.setThumbnail(user._id.toString(), id, file.buffer, contentType);
  }

  @Get(':id/thumbnail')
  @ApiNotFoundResponse({ description: 'No such design, or it has no thumbnail.' })
  async thumbnail(
    @CurrentUser() user: UserRecord,
    @Param('id', ParseObjectIdPipe) id: string,
    @Res({ passthrough: true }) response: Response,
  ): Promise<StreamableFile> {
    const image = await this.designs.getThumbnail(user._id.toString(), id);
    // The URL carries a version query, so the browser may keep it forever.
    response.setHeader('Cache-Control', 'private, max-age=31536000, immutable');
    const options = { type: image.contentType };
    // Two constructor overloads (bytes vs stream), so the union has to be narrowed explicitly.
    return Buffer.isBuffer(image.body)
      ? new StreamableFile(image.body, options)
      : new StreamableFile(image.body, options);
  }
}
