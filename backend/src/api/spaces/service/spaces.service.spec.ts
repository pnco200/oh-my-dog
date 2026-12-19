import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { DoSpacesServiceLib } from '../index';
import { DoSpacesService } from './spaces.service';

describe('DigitalOcean Spaces', () => {
  it('rejects uploads before contacting storage when credentials are missing', async () => {
    const putObject = jest.fn();
    const module = await Test.createTestingModule({
      providers: [
        DoSpacesService,
        { provide: ConfigService, useValue: { get: () => undefined } },
        { provide: DoSpacesServiceLib, useValue: { putObject } },
      ],
    }).compile();

    const service = module.get(DoSpacesService);
    await expect(service.uploadFile({} as Express.Multer.File, 'dogs', 'images'))
      .rejects.toThrow('DigitalOcean Spaces is not configured');
    expect(putObject).not.toHaveBeenCalled();
    await module.close();
  });
});
