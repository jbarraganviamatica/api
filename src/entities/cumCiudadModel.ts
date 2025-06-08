import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_ciudad")
export class CumCiudadModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "cod_ciudad",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCiudad: number;

  @Column("varchar", { name: "nombre", nullable: true, length: 255 })
  nombre: string | null;

  @Column("text", { name: "motivo", nullable: true })
  motivo: string | null;

  @Column("numeric", {
    name: "valor_riesgo",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorRiesgo: number | null;

  @Column("numeric", {
    name: "cod_pais_erp",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPaisErp: number | null;

  @Column("numeric", {
    name: "cod_provincia_erp",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codProvinciaErp: number | null;

  @Column("numeric", {
    name: "cod_ciudad_erp",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCiudadErp: number | null;

  @Column("varchar", { name: "codigo", nullable: true, length: 5 })
  codigo: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
