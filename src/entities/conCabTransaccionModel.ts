import {
  Column,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  OneToMany,
  OneToOne,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { ComCabFacturaAut } from "./ComCabFacturaAut";
// import { ComCabFacturaContrato } from "./ComCabFacturaContrato";
// import { ConDetTransaccion } from "./ConDetTransaccion";
// import { ConCabMayorizacionPool } from "./ConCabMayorizacionPool";
// import { ConTransaccionDivisa } from "./ConTransaccionDivisa";
// import { CxcCabCancelacion } from "./CxcCabCancelacion";
// import { ImpCabLiquidacion } from "./ImpCabLiquidacion";
// import { InvCabMovimiento } from "./InvCabMovimiento";
// import { VtsCabFactura } from "./VtsCabFactura";

// @Index(
//   "fk_con_cab_transaccion_con_tipo_movimiento1",
//   ["codEmpresa", "codTipoMov"],
//   {}
// )
// @Index(
//   "fk_con_cab_transaccion_con_tipo_movimiento1_idx",
//   ["codTipoMov", "codEmpresa"],
//   {}
// )
// @Index("punto_Venta", ["codEmpresa", "codTurnoPtv"], {})
// @Index("XIF1CON_CAB_TRANSACCION", ["codEmpresa"], {})
// @Index(
//   "XPKCON_CAB_TRANSACCION",
//   ["codEmpresa", "codCabTransaccion", "codSucursal"],
//   { unique: true }
// )
@Entity("con_cab_transaccion")
export class ConCabTransaccionModel {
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
    name: "cod_cab_transaccion"
  })
  codCabTransaccion: string;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_mov",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMov: number;

  @Column("numeric", { 
    name: "sec_movimiento", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  secMovimiento: number;

  @Column("numeric", {
    name: "cod_modulo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModulo: number | null;

  @Column("char", { name: "tipo_asiento_contable", nullable: true, length: 1 })
  tipoAsientoContable: string | null;

  @Column("varchar", {
    name: "est_grabado_completo",
    nullable: true,
    length: 2,
  })
  estGrabadoCompleto: string | null;

  @Column("varchar", { name: "est_mayorizacion", nullable: true, length: 2 })
  estMayorizacion: string | null;

  @Column("numeric", {
    name: "cod_moneda",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMoneda: number | null;

  @Column("numeric", {
    name: "tot_moneda_local_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totMonedaLocalDebito: number | null;

  @Column("numeric", {
    name: "tot_moneda_foranea_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totMonedaForaneaDebito: number | null;

  @Column("numeric", {
    name: "tot_moneda_local_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totMonedaLocalCredito: number | null;

  @Column("numeric", {
    name: "tot_moneda_foranea_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totMonedaForaneaCredito: number | null;

  @Column("datetime", { name: "fec_comprobante", nullable: true })
  fecComprobante: Date | null;

  @Column("numeric", {
    name: "cod_sucursal",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSucursal: number | null;

  @Column("numeric", {
    name: "cod_departamento",
    nullable: true,
    precision: 6,
    scale: 0,
  })
  codDepartamento: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("date", { name: "fec_emision", nullable: true })
  fecEmision: string | null;

  @Column("numeric", { 
    name: "cod_usuario_ing", 
    nullable: true, 
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", { 
    name: "cod_usuario_act", 
    nullable: true, 
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codUsuarioAct: number | null;

  @Column("numeric", {
    name: "tip_cambio",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  tipCambio: number | null;

  @Column("char", { name: "fec_mayorizacion", nullable: true, length: 20 })
  fecMayorizacion: string | null;

  @Column("numeric", { 
    name: "usu_mayorizacion", 
    nullable: true, 
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  usuMayorizacion: number | null;

  @Column("varchar", { name: "glosa", nullable: true, length: 900 })
  glosa: string | null;

  @Column("varchar", { name: "beneficiario", nullable: true, length: 300 })
  beneficiario: string | null;

  @Column("numeric", {
    name: "asiento_anulacion",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  asientoAnulacion: number | null;

  @Column("numeric", { 
    name: "cod_usuario_anu", 
    nullable: true, 
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codUsuarioAnu: number | null;

  @Column("date", { name: "fec_anulacion", nullable: true })
  fecAnulacion: string | null;

  @Column("char", {
    name: "mostrar_rep_ajustado",
    nullable: true,
    comment:
      "Columna que en el reporte ajustado que se encuentra en el mayor de cuentas mostrara los movimientos que esten en S de este campo",
    length: 2,
    default: () => "'S'",
  })
  mostrarRepAjustado: string | null;

  @Column("numeric", {
    name: "cod_turno_ptv",
    nullable: true,
    precision: 6,
    scale: 0,
  })
  codTurnoPtv: number | null;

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

  @Column("numeric", {
    name: "cod_opcion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codOpcion: number | null;

  // @OneToMany(
  //   () => ComCabFacturaAut,
  //   (comCabFacturaAut) => comCabFacturaAut.conCabTransaccion
  // )
  // comCabFacturaAuts: ComCabFacturaAut[];

  // @OneToMany(
  //   () => ComCabFacturaContrato,
  //   (comCabFacturaContrato) => comCabFacturaContrato.conCabTransaccion
  // )
  // comCabFacturaContratoes: ComCabFacturaContrato[];

  // @OneToMany(
  //   () => ConDetTransaccion,
  //   (conDetTransaccion) => conDetTransaccion.conCabTransaccion
  // )
  // conDetTransaccions: ConDetTransaccion[];

  // @ManyToMany(
  //   () => ConCabMayorizacionPool,
  //   (conCabMayorizacionPool) => conCabMayorizacionPool.conCabTransaccions
  // )
  // @JoinTable({
  //   name: "con_pool_transaccion",
  //   joinColumns: [
  //     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //     {
  //       name: "cod_cab_transaccion",
  //       referencedColumnName: "codCabTransaccion",
  //     },
  //   ],
  //   inverseJoinColumns: [
  //     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //     { name: "cod_pool", referencedColumnName: "codPool" },
  //   ],
  //   schema: "desarrollo_version2",
  // })
  // conCabMayorizacionPools: ConCabMayorizacionPool[];

  // @OneToOne(
  //   () => ConTransaccionDivisa,
  //   (conTransaccionDivisa) => conTransaccionDivisa.conCabTransaccion
  // )
  // conTransaccionDivisa: ConTransaccionDivisa;

  // @OneToMany(
  //   () => CxcCabCancelacion,
  //   (cxcCabCancelacion) => cxcCabCancelacion.conCabTransaccion
  // )
  // cxcCabCancelacions: CxcCabCancelacion[];

  // @OneToMany(
  //   () => ImpCabLiquidacion,
  //   (impCabLiquidacion) => impCabLiquidacion.conCabTransaccion
  // )
  // impCabLiquidacions: ImpCabLiquidacion[];

  // @OneToMany(
  //   () => InvCabMovimiento,
  //   (invCabMovimiento) => invCabMovimiento.conCabTransaccion
  // )
  // invCabMovimientos: InvCabMovimiento[];

  // @OneToMany(
  //   () => VtsCabFactura,
  //   (vtsCabFactura) => vtsCabFactura.conCabTransaccion
  // )
  // vtsCabFacturas: VtsCabFactura[];
}
