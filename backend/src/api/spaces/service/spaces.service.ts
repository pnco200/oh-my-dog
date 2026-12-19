import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';
import { DoSpacesServiceLib } from '../index';
import { Multer } from 'multer';
@Injectable()
export class DoSpacesService {
  @Inject(ConfigService)
  private readonly config: ConfigService;

  constructor(@Inject(DoSpacesServiceLib) private readonly s3: AWS.S3) { }

  async uploadFile(file: Express.Multer.File, folder: string, type: string) {
    if (!this.config.get('DO_ACCESS_KEY_ID') || !this.config.get('DO_SECRET_ACCESS_KEY') ||
        !this.config.get('DO_BUCKET_NAME') || !this.config.get('DO_PUBLIC_INSTANCE_LINK')) {
      throw new Error('DigitalOcean Spaces is not configured');
    }

    // Precaution to avoid having 2 files with the same name
    const fileName = `${type}/${folder}/${Date.now()}-${file[0].originalname
      }`;

    // Return a promise that resolves only when the file upload is complete
    return new Promise((resolve, reject) => {
      this.s3.putObject(
        {
          Bucket: this.config.get('DO_BUCKET_NAME'),
          Key: fileName,
          Body: file[0].buffer,
          ACL: 'public-read',
          ContentType: file[0].mimetype
        },
        (error: AWS.AWSError) => {
          if (!error) {
            resolve(
              this.config.get('DO_PUBLIC_INSTANCE_LINK') + `/${fileName}`
            );
          }
          else {
            reject(
              new Error(
                `DoSpacesService_ERROR: ${error.code || 'Something went wrong'}`,
              ),
            );
          }
        },
      );
    });
  }
}
