import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

interface FindIncidentsParams {
  crimeType?: string;
  category?: string;
  from?: string;
  to?: string;
  comunaCode?: number;
  barrioCode?: string;
  bbox?: [number, number, number, number]; // [minLon, minLat, maxLon, maxLat]
  limit?: number;
}

@Injectable()
export class IncidentsService {
  constructor(private readonly dataSource: DataSource) {}

  async findIncidents(params: FindIncidentsParams) {
    const conditions: string[] = [];
    const values: any[] = [];
    let idx = 1;

    if (params.crimeType) {
      conditions.push(`crime_type = $${idx++}`);
      values.push(params.crimeType);
    }

    if (params.category) {
      conditions.push(`category = $${idx++}`);
      values.push(params.category);
    }

    if (params.from) {
      conditions.push(`datetime >= $${idx++}`);
      values.push(params.from);
    }

    if (params.to) {
      conditions.push(`datetime <= $${idx++}`);
      values.push(params.to);
    }

    if (params.comunaCode !== undefined) {
      conditions.push(`comuna_code = $${idx++}`);
      values.push(params.comunaCode);
    }

    if (params.barrioCode) {
      conditions.push(`barrio_code = $${idx++}`);
      values.push(params.barrioCode);
    }

    if (params.bbox) {
      const [minLon, minLat, maxLon, maxLat] = params.bbox;
      conditions.push(
        `geom && ST_MakeEnvelope($${idx++}, $${idx++}, $${idx++}, $${idx++}, 4326)`,
      );
      values.push(minLon, minLat, maxLon, maxLat);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const limit = params.limit && params.limit > 0 ? params.limit : 1000;

    const rows = await this.dataSource.query(
      `
      SELECT
        id,
        crime_type,
        category,
        datetime,
        comuna_code,
        barrio_code,
        ST_AsGeoJSON(geom)::json AS geometry
      FROM incidents_official
      ${whereClause}
      ORDER BY datetime DESC
      LIMIT ${limit}
      `,
      values,
    );

    return {
      type: 'FeatureCollection',
      features: rows.map((row) => ({
        type: 'Feature',
        geometry: row.geometry,
        properties: {
          id: row.id,
          crimeType: row.crime_type,
          category: row.category,
          datetime: row.datetime,
          comunaCode: row.comuna_code,
          barrioCode: row.barrio_code,
        },
      })),
    };
  }
}
