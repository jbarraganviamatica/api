import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("afi_historico_depreciacion")
export class AfiHistoricoDepreciacionModel {
  @Column("numeric", {
    name: "cod_empresa",
    primary: true,
    precision: 18,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    name: "cod_activo",
    primary: true,
    precision: 18,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codActivo: number | null;

  @Column("numeric", {
    name: "cod_cab_depreciacion",
    primary: true,
    precision: 25,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabDepreciacion: number | null;

  @Column("date", {
    name: "fec_depreciacion",
    nullable: true,
  })
  fecDepreciacion: Date | null;

  @Column("numeric", {
    name: "valor_depreciacion",
    precision: 25,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDepreciacion: number | null;

  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha ingreso",
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario",
    precision: 10,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuario: number | null;

  @Column("numeric", {
    name: "nro_mes",
    precision: 10,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroMes: number | null;

  @Column("numeric", {
    name: "valor_activo",
    precision: 25,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorActivo: number | null;

  @Column("varchar", { name: "estado_depreciacion", nullable: true, length: 10 })
  estadoDepreciacion: string | null;

}
