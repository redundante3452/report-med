import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Comuna } from './entitys/comuna.entity';
import { Barrio } from './entitys/barrio.entity';

@Injectable()
export class GeoService {
  constructor(
    @InjectRepository(Comuna)
    private readonly comunaRepo: Repository<Comuna>,
    @InjectRepository(Barrio)
    private readonly barrioRepo: Repository<Barrio>,
    private readonly dataSource: DataSource,
  ) {}

  async getComunasGeoJSON() {
    const rows = await this.dataSource.query(
      `
      SELECT
        id,
        code,
        name,
        ST_AsGeoJSON(geom)::json AS geometry
      FROM comunas
      `,
    );

    return {
      type: 'FeatureCollection',
      features: rows.map((row) => ({
        type: 'Feature',
        geometry: row.geometry,
        properties: {
          id: row.id,
          code: row.code,
          name: row.name,
        },
      })),
    };
  }

  async getBarriosGeoJSON(comunaCode?: number) {
    const params: any[] = [];
    let whereClause = '';

    if (comunaCode !== undefined) {
      whereClause = 'WHERE comuna_code = $1';
      params.push(comunaCode);
    }

    const rows = await this.dataSource.query(
      `
      SELECT
        id,
        code,
        name,
        comuna_code,
        ST_AsGeoJSON(geom)::json AS geometry
      FROM barrios
      ${whereClause}
      `,
      params,
    );

    return {
      type: 'FeatureCollection',
      features: rows.map((row) => ({
        type: 'Feature',
        geometry: row.geometry,
        properties: {
          id: row.id,
          code: row.code,
          name: row.name,
          comunaCode: row.comuna_code,
        },
      })),
    };
  }
}
