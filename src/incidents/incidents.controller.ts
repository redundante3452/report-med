import { Controller, Get, Query } from '@nestjs/common';
import { IncidentsService } from './incidents.service';

@Controller('incidents')
export class IncidentsController {
  constructor(private readonly incidentsService: IncidentsService) {}

  @Get()
  async getIncidents(
    @Query('crimeType') crimeType?: string,
    @Query('category') category?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('comunaCode') comunaCode?: string,
    @Query('barrioCode') barrioCode?: string,
    @Query('bbox') bbox?: string,
    @Query('limit') limit?: string,
  ) {
    let parsedBbox: [number, number, number, number] | undefined;

    if (bbox) {
      const parts = bbox.split(',').map((v) => Number(v.trim()));
      if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
        parsedBbox = [parts[0], parts[1], parts[2], parts[3]];
      }
    }

    return this.incidentsService.findIncidents({
      crimeType,
      category,
      from,
      to,
      comunaCode: comunaCode ? Number(comunaCode) : undefined,
      barrioCode,
      bbox: parsedBbox,
      limit: limit ? Number(limit) : undefined,
    });
  }
}
