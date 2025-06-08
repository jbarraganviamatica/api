import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("sri_cuenta_retencion")
export class SriCuentaRetencionModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_retencion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRetencion: number;

  @Column("varchar", { name: "codigo_sri", nullable: true, length: 10 })
  codigoSri: string | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 300 })
  descripcion: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_cuenta",
    precision: 8,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number;

  @Column("numeric", {
    name: "cod_tipo_retencion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoRetencion: number | null;

  @Column("numeric", {
    name: "porcentaje_ret",
    nullable: true,
    precision: 15.5,
    scale: 5,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcentajeRet: number | null;

  @Column("numeric", {
    name: "cod_cuenta_cxc",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaCxc: number | null;

  @Column("char", { name: "est_cuenta_ret", nullable: true, length: 1 })
  estCuentaRet: string | null;

  @Column("char", { name: "permite_pto_venta", nullable: true, length: 1 })
  permitePtoVenta: string | null;

  @Column("datetime", {
    name: "fec_ult_sync",
    nullable: true,
  })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idProcesoSync: number | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 3 })
  estado: string | null;

  @Column("varchar", { name: "ret_uso_dividendo", nullable: true, length: 2 })
  retUsoDividendo: string | null;

  @Column("varchar", { name: "ret_uso_rango", nullable: true, length: 2 })
  retUsoRango: string | null;

  @Column("numeric", {
    name: "rango_desde",
    nullable: true,
    precision: 6,
    scale: 5,
    transformer: new ColumnNumericTransformerHelper()
  })
  rangoDesde: number | null;

  @Column("numeric", {
    name: "rango_hasta",
    nullable: true,
    precision: 6,
    scale: 5,
    transformer: new ColumnNumericTransformerHelper()
  })
  rangoHasta: number | null;

}