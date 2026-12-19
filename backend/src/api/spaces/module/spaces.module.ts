import { Module } from '@nestjs/common';
import { DoSpacesService } from '../service/spaces.service';
import { DoSpacesServiceProvider } from '../index';

@Module({
  imports: [],
  controllers: [],
  providers: [
    DoSpacesServiceProvider, 
    DoSpacesService
  ],
  exports: [DoSpacesService]
})
export class SpacesModule {}