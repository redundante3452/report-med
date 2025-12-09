import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'comunas' })
export class Comuna {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'code', type: 'integer' })
  code: number;

  @Column({ name: 'name', type: 'text' })
  name: string;

  // Guardamos el polígono en PostGIS
  @Column({
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  geom: string;
}
