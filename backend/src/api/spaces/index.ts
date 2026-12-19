import * as AWS from 'aws-sdk';
import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export const DoSpacesServiceLib = 'lib:do-spaces-service';

export const DoSpacesServiceProvider: Provider<AWS.S3> = {
  provide: DoSpacesServiceLib,
  inject: [ConfigService],
  useFactory: (config: ConfigService) => new AWS.S3({
    endpoint: 'https://sfo3.digitaloceanspaces.com',
    credentials: new AWS.Credentials({
      accessKeyId: config.get<string>('DO_ACCESS_KEY_ID') || '',
      secretAccessKey: config.get<string>('DO_SECRET_ACCESS_KEY') || '',
    }),
  }),
};
