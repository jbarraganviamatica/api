import { Column, Entity, Index, JoinColumn, OneToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CxcDetCancelacion } from "./CxcDetCancelacion";

@Index("cod_det_cancelacion", ["codDetCancelacion"], {})
@Entity("cxc_control_depositos")
export class CxcControlDepositosModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_cancelacion"
  })
  codCabCancelacion: string;

  @Column("numeric", {
    primary: true,
    name: "cod_det_cancelacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetCancelacion: number;

  @Column("numeric", {
    name: "cod_forma_pago",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFormaPago: number | null;

  @Column("varchar", { name: "cod_documento", nullable: true, length: 18 })
  codDocumento: string | null;

  @Column("numeric", {
    name: "cod_banco",
    nullable: true,
    comment: "cod_banco de tabla seg_banco",
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("date", { name: "fec_documento", nullable: true })
  fecDocumento: string | null;

  @Column("numeric", {
    name: "cod_cliente",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCliente: number | null;

  @Column("numeric", { name: "monto", nullable: true, precision: 15, scale: 2 })
  monto: number | null;

  @Column("numeric", { name: "abono", nullable: true, precision: 15, scale: 2 })
  abono: number | null;

  @Column("numeric", { name: "saldo", nullable: true, precision: 15, scale: 2 })
  saldo: number | null;

  @Column("numeric", {
    name: "cod_banco_deposito",
    nullable: true,
    comment: "cod_maestro_banco de la tabla caj_bank_maestro_bancos",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBancoDeposito: number | null;

  @Column("bigint", {
    name: "numero_deposito"
  })
  numeroDeposito: string | null;

  @Column("date", { name: "fecha_deposito", nullable: true })
  fechaDeposito: string | null;

  @Column("numeric", {
    name: "cod_cobrador",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCobrador: number | null;

  @Column("varchar", { name: "est_deposito", nullable: true, length: 2 })
  estDeposito: string | null;

  @Column("varchar", { name: "est_confirmacion", nullable: true, length: 2 })
  estConfirmacion: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion1",
    nullable: true
  })
  codCabTransaccion1: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion2",
    nullable: true
  })
  codCabTransaccion2: string | null;

  @Column("bigint", {
    name: "cod_cab_transaccion3",
    nullable: true
  })
  codCabTransaccion3: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("bigint", {
    name: "cod_mov_bancos",
    nullable: true
  })
  codMovBancos: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("numeric", {
    name: "cod_caja",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCaja: number | null;

  @Column("numeric", {
    name: "cod_mov_caja",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMovCaja: number | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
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

  // @Column("varchar", { name: "opcion_deposito", nullable: true, length: 4 })
  // opcionDeposito: string | null;

  // @OneToOne(
  //   () => CxcDetCancelacion,
  //   (cxcDetCancelacion) => cxcDetCancelacion.cxcControlDepositos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_cancelacion", referencedColumnName: "codCabCancelacion" },
  //   { name: "cod_det_cancelacion", referencedColumnName: "codDetCancelacion" },
  // ])
  // cxcDetCancelacion: CxcDetCancelacion;
}
