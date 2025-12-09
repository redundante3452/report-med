import { Controller, Get, Query } from '@nestjs/common';
import { GeoService } from './geo.service';

@Controller('geo')
export class GeoController {
  constructor(private readonly geoService: GeoService) {}

  @Get('comunas')
  async getComunas() {
    return this.geoService.getComunasGeoJSON();
  }

  @Get('barrios')
  async getBarrios(@Query('comunaCode') comunaCode?: string) {
    const code = comunaCode ? Number(comunaCode) : undefined;
    return this.geoService.getBarriosGeoJSON(code);
  }
}
