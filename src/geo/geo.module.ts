import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GeoService } from './geo.service';
import { GeoController } from './geo.controller';
import { Comuna } from './entitys/comuna.entity';
import { Barrio } from './entitys/barrio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Comuna, Barrio])],
  providers: [GeoService],
  controllers: [GeoController],
})
export class GeoModule {}
