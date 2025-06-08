import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxpMovimientos } from "./CxpMovimientos";

@Index(
  "fk_cxp_provicion_movimientos_cxp_movimientos1_idx",
  ["codEmpresa", "codMovimiento"],
  {}
)
@Entity("cxp_provicion_movimientos")
export class CxpProvicionMovimientosModel {
  @Column("decimal", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("decimal", {
    primary: true,
    name: "cod_movimiento",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMovimiento: number;

  @Column("decimal", {
    primary: true,
    name: "sec_provicion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  secProvicion: number;

  @Column("bigint", {
    name: "cod_cab_transaccion",
    nullable: true,
  })
  codCabTransaccion: string | null;

  @Column("decimal", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuenta: number | null;

  @Column("char", { name: "estado_graba_iva", nullable: true, length: 18 })
  estadoGrabaIva: string | null;

  @Column("decimal", {
    name: "monto",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(),
  })
  monto: number | null;

  @Column("decimal", {
    name: "ICE",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(),
  })
  ice: number | null;

  @Column("decimal", {
    name: "IRBPNR",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper(),
  })
  irbpnr: number | null;

  @Column("char", {
    name: "est_provicion_movimiento",
    nullable: true,
    length: 1,
  })
  estProvicionMovimiento: string | null;

  @Column("decimal", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("decimal", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioAct: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("decimal", {
    name: "cod_tipo_sustento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoSustento: number | null;

  @Column("decimal", {
    name: "cod_declaracion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codDeclaracion: number | null;

  @Column("decimal", {
    name: "cod_retencion_fte",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codRetencionFte: number | null;

  @Column("decimal", {
    name: "cod_retencion_iva",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codRetencionIva: number | null;

  @Column("char", {
    name: "tipo_pago",
    nullable: true,
    comment: "Bien = B,\r\nServicio = S,\r\nReembolso = R",
    length: 1,
  })
  tipoPago: string | null;

  @Column("decimal", {
    name: "cod_centro_costo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCentroCosto: number | null;

  @Column("decimal", {
    name: "cod_impuesto",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codImpuesto: number;

  // @ManyToOne(
  //   () => CxpMovimientos,
  //   (cxpMovimientos) => cxpMovimientos.cxpProvicionMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_movimiento", referencedColumnName: "codMovimiento" },
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  // ])
  // cxpMovimientos: CxpMovimientos;
}
