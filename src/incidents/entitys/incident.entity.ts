import { Column, Entity, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity({ name: 'incidents_official' })
export class Incident {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'source_id', type: 'text', nullable: true })
  sourceId: string | null;

  @Column({ name: 'crime_type', type: 'text' })
  crimeType: string;

  @Column({ name: 'category', type: 'text' }) // 'delito' | 'contravencion'
  category: string;

  @Column({ name: 'datetime', type: 'timestamptz' })
  datetime: Date;

  @Index()
  @Column({ name: 'year', type: 'integer' })
  year: number;

  @Index()
  @Column({ name: 'month', type: 'integer' })
  month: number;

  @Index()
  @Column({ name: 'comuna_code', type: 'integer', nullable: true })
  comunaCode: number | null;

  @Index()
  @Column({ name: 'barrio_code', type: 'text', nullable: true })
  barrioCode: string | null;

  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326,
  })
  geom: string;

  @Column({ name: 'metadata', type: 'jsonb', nullable: true })
  metadata: Record<string, any> | null;
}
