import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("conf_historico_iva")
export class ConfHistoricoIvaModel {
  @Column("numeric", {
    primary: true,
    name: "cod_historico_iva",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codHistoricoIva: number;

  @Column("numeric", {
    name: "cod_impuesto",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codImpuesto: number;

  @Column("date", { primary: true, name: "fecha_desde" })
  fechaDesde: string;

  @Column("date", { primary: true, name: "fecha_hasta" })
  fechaHasta: string;

  @Column("numeric", {
    primary: true,
    name: "porcentaje_iva",
    precision: 10,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  porcentajeIva: number;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("varchar", { name: "ajuste_temporal", nullable: true, length: 1 })
  ajusteTemporal: string | null;

  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioIng: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
  })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioAct: number | null;
}
