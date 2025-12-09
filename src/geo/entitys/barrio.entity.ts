import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'barrios' })
export class Barrio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'code', type: 'text' })
  code: string;

  @Column({ name: 'name', type: 'text' })
  name: string;

  @Column({ name: 'comuna_code', type: 'integer' })
  comunaCode: number;

  @Column({
    type: 'geometry',
    spatialFeatureType: 'MultiPolygon',
    srid: 4326,
  })
  geom: string;
}
