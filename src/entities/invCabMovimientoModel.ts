import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { ImpCabLiquidacion } from "./ImpCabLiquidacion";
// import { ConCabTransaccion } from "./ConCabTransaccion";
// import { InvCabTransformacion } from "./InvCabTransformacion";
// import { InvDetDevolucion } from "./InvDetDevolucion";
// import { InvDetMovimiento } from "./InvDetMovimiento";
// import { InvMovimientoCxp } from "./InvMovimientoCxp";

// @Index("cod_cab_movimiento", ["codCabMovimiento"], {})
// @Index(
//   "fk_inv_cab_movimiento_con_cab_transaccion1_idx",
//   ["codEmpresa", "codCabTransaccion"],
//   {}
// )
// @Index("XIF2INV_CAB_MOVIMIENTO", ["codBodega", "codEmpresa"], {})
// @Index("XIF3INV_CAB_MOVIMIENTO", ["codTipoIngreso", "codEmpresa"], {})
// @Index("XPKINV_CAB_MOVIMIENTO", ["codEmpresa", "codCabMovimiento"], {
//   unique: true,
// })
@Entity("inv_cab_movimiento")
export class InvCabMovimientoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_movimiento"
  })
  codCabMovimiento: string;

  @Column("bigint", {
    name: "cod_cab_transaccion"
  })
  codCabTransaccion: string;

  @Column("numeric", {
    name: "cod_proveedor",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProveedor: number | null;

  @Column("numeric", {
    name: "cod_bodega",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBodega: number | null;

  @Column("varchar", { name: "tipo_movimiento", nullable: true, length: 3 })
  tipoMovimiento: string | null;

  @Column("numeric", {
    name: "cod_tipo_ingreso",
    nullable: true,
    comment:
      "1: Devolucion \r\n2: Compra\r\n3: Directo \r\n4: transferencia indirecta\r\n5: Compra directa\r\n6: Transformacion\r\n7: Despacho (ingreso bod virtual transito)\r\n8: Despacho (ingreso bod virtual facturacion)\r\n9: Guia (ingreso bod virtual consignacion)",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoIngreso: number | null;

  @Column("varchar", {
    name: "tipo_egreso",
    nullable: true,
    comment:
      "6: Transformacion \r\n7: Transferencia de alquiler \r\n8: Facturacion \r\n9: Movimiento de egreso por consignacion \r\nD: Egreso por pedido \r\nE: Movimiento de egreso \r\nDEV: Devolucion ",
    length: 3,
  })
  tipoEgreso: string | null;

  @Column("bigint", {
    name: "cod_referencia",
    nullable: true
  })
  codReferencia: string | null;

  @Column("numeric", {
    name: "cod_motivo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMotivo: number | null;

  @Column("date", { name: "fecha", nullable: true })
  fecha: string | null;

  @Column("numeric", {
    name: "valor_movimiento",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorMovimiento: number | null;

  @Column("numeric", { 
    name: "origen", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  origen: number | null;

  @Column("numeric", {
    name: "destino",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  destino: number | null;

  @Column("varchar", { name: "num_referencia", nullable: true, length: 150 })
  numReferencia: string | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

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
    name: "subtotal",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  subtotal: number | null;

  @Column("numeric", {
    name: "val_ICE",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valIce: number | null;

  @Column("numeric", {
    name: "val_IRBPNR",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valIrbpnr: number | null;

  @Column("numeric", { 
    name: "total", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper() 
  })
  total: number | null;

  @Column("numeric", {
    name: "cod_cliente",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCliente: number | null;

  @Column("varchar", { name: "tipo_transferencia", nullable: true, length: 3 })
  tipoTransferencia: string | null;

  @Column("numeric", {
    name: "sec_movimiento",
    nullable: true,
    comment: "LA SECUENCIA D EMOVIMIENTOS POR BODEGA",
    precision: 15,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secMovimiento: number | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 200 })
  descripcion: string | null;

  @Column("char", {
    name: "estado",
    nullable: true,
    comment: "Estado usado para la devolucion",
    length: 3,
  })
  estado: string | null;
  
  @Column("bigint", {
    name: "cod_cab_despacho",
    nullable: true
  })
  codCabDespacho: string | null;

  @Column("varchar", { name: "fact_egre_dev", nullable: true, length: 30 })
  factEgreDev: string | null;

  @Column("varchar", { name: "concepto", nullable: true, length: 150 })
  concepto: string | null;

  @Column("numeric", {
    name: "cod_cab_factura",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabFactura: number | null;

  @Column("numeric", {
    name: "porcentaje_iva",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcentajeIva: number | null;

  @Column("numeric", {
    name: "cod_ruta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRuta: number | null;

  @Column("numeric", {
    name: "cod_cab_despacho_camion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCabDespachoCamion: number | null;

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
    name: "valor_iva",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorIva: number | null;

  @Column("numeric", {
    name: "diferencia_costos",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  diferenciaCostos: number | null;

  @Column("varchar", {
    name: "cod_cab_transaccion_anu",
    nullable: true,
    length: 18,
  })
  codCabTransaccionAnu: string | null;

  @Column("longtext", { name: "nota_movimiento_bodega", nullable: true })
  notaMovimientoBodega: string | null;

  @Column("varchar", {
    name: "est_ioc",
    nullable: true,
    comment: "Guarda estado de anulacion del movimiento de Ingreso de OC",
    length: 5,
  })
  estIoc: string | null;

  @Column("numeric", {
    name: "cod_turno",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTurno: number | null;

  @Column("numeric", {
    name: "cod_tipo_movimiento",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMovimiento: number | null;

  // @ManyToMany(
  //   () => ImpCabLiquidacion,
  //   (impCabLiquidacion) => impCabLiquidacion.invCabMovimientos
  // )
  // impCabLiquidacions: ImpCabLiquidacion[];

  // @ManyToOne(
  //   () => ConCabTransaccion,
  //   (conCabTransaccion) => conCabTransaccion.invCabMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_transaccion", referencedColumnName: "codCabTransaccion" },
  // ])
  // conCabTransaccion: ConCabTransaccion;

  // @OneToMany(
  //   () => InvCabTransformacion,
  //   (invCabTransformacion) => invCabTransformacion.invCabMovimiento
  // )
  // invCabTransformacions: InvCabTransformacion[];

  // @OneToMany(
  //   () => InvCabTransformacion,
  //   (invCabTransformacion) => invCabTransformacion.invCabMovimiento2
  // )
  // invCabTransformacions2: InvCabTransformacion[];

  // @OneToMany(
  //   () => InvDetDevolucion,
  //   (invDetDevolucion) => invDetDevolucion.invCabMovimiento
  // )
  // invDetDevolucions: InvDetDevolucion[];

  // @OneToMany(
  //   () => InvDetMovimiento,
  //   (invDetMovimiento) => invDetMovimiento.invCabMovimiento
  // )
  // invDetMovimientos: InvDetMovimiento[];

  // @OneToMany(
  //   () => InvMovimientoCxp,
  //   (invMovimientoCxp) => invMovimientoCxp.invCabMovimiento
  // )
  // invMovimientoCxps: InvMovimientoCxp[];
}
