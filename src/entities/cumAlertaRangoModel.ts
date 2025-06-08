import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_alerta_rango")
export class CumAlertaRangoModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "cod_alerta",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codAlerta: number;

  @Column("numeric", {
    name: "cod_tipo_alerta",
    nullable: true,
    precision: 11,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoAlerta: number;

  @Column("varchar", { name: "nombre", nullable: true, length: 255 })
  nombre: string | null;

  @Column("varchar", { name: "texto", nullable: true, length: 255 })
  texto: string | null;

  @Column("varchar", { name: "color", nullable: true, length: 10 })
  color: string | null; 

  @Column("numeric", {
    name: "rango_desde",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  rangoDesde: number | null;

  @Column("numeric", {
    name: "rango_hasta",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  rangoHasta: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}