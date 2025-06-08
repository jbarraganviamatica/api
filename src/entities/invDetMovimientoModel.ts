import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { ImpRelacionInventario } from "./ImpRelacionInventario";
// import { InvProducto } from "./InvProducto";
// import { InvCabMovimiento } from "./InvCabMovimiento";

// @Index(
//   "fk_inv_det_movimiento_inv_producto1_idx",
//   ["codEmpresa", "codProducto"],
//   {}
// )
// @Index("XIF1INV_DET_MOVIMIENTO", ["codEmpresa", "codCabMovimiento"], {})
// @Index(
//   "XPKINV_DET_MOVIMIENTO",
//   ["codEmpresa", "codDetMovimiento", "codCabMovimiento"],
//   { unique: true }
// )
@Entity("inv_det_movimiento")
export class InvDetMovimientoModel {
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
    name: "cod_det_movimiento",
    precision: 16,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetMovimiento: number;

  @Column("bigint", {
    primary: true,
    name: "cod_cab_movimiento"
  })
  codCabMovimiento: string;

  @Column("numeric", {
    name: "cod_producto",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProducto: number | null;

  @Column("numeric", {
    name: "stock_actual_bodega",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  stockActualBodega: number | null;

  @Column("numeric", {
    name: "cant_solicitada",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantSolicitada: number | null;

  @Column("numeric", {
    name: "cant_llegada",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantLlegada: number | null;

  @Column("numeric", {
    name: "cant_pendiente",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantPendiente: number | null;

  @Column("numeric", {
    name: "cant_devuelta",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantDevuelta: number | null;

  @Column("numeric", {
    name: "llega_hoy",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  llegaHoy: number | null;

  @Column("char", { name: "est_detalle_movimiento", nullable: true, length: 1 })
  estDetalleMovimiento: string | null;

  @Column("numeric", {
    name: "cod_bodega",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBodega: number | null;

  @Column("numeric", {
    name: "costo_prod",
    nullable: true,
    precision: 18,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  costoProd: number | null;

  @Column("numeric", { 
    name: "ICE", 
    nullable: true, 
    precision: 18, 
    scale: 4 
  })
  ice: number | null;

  @Column("numeric", {
    name: "IRBPNR",
    nullable: true,
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  irbpnr: number | null;

  @Column("char", { name: "est_ubi_producto", nullable: true, length: 1 })
  estUbiProducto: string | null;

  @Column("numeric", {
    name: "cant_ubicada",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantUbicada: number | null;

  @Column("char", {
    name: "bonificacion",
    nullable: true,
    comment:
      "Este campo va a servir para identificar cuando el proveedor dio el producto como regalo o con 100% de descuento",
    length: 2,
  })
  bonificacion: string | null;

  @Column("int", { 
    name: "cod_ubicacion", 
    nullable: true 
  })
  codUbicacion: number | null;

  @Column("varchar", { name: "nro_serie", nullable: true, length: 50 })
  nroSerie: string | null;

  @Column("varchar", { name: "serie_motor", nullable: true, length: 50 })
  serieMotor: string | null;

  @Column("varchar", { name: "horas_trabajo", nullable: true, length: 50 })
  horasTrabajo: string | null;

  @Column("numeric", {
    name: "cod_modelo_equipo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModeloEquipo: number | null;

  @Column("varchar", {
    name: "num_ident_equipo",
    nullable: true,
    comment: "Numero de identificacion del equipo",
    length: 50,
  })
  numIdentEquipo: string | null;

  @Column("numeric", {
    name: "porc_descuento",
    nullable: true,
    precision: 7,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcDescuento: number | null;

  @Column("numeric", {
    name: "val_descuento",
    nullable: true,
    precision: 16,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  valDescuento: number | null;

  @Column("numeric", {
    name: "costo_antiguo",
    nullable: true,
    precision: 16,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  costoAntiguo: number | null;

  @Column("numeric", {
    name: "cant_devuelta_no_ubi",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantDevueltaNoUbi: number | null;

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

  @Column("varchar", { name: "est_iva", nullable: true, length: 2 })
  estIva: string | null;

  @Column("numeric", {
    name: "sec_det_orden_compra",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetOrdenCompra: number | null;

  // @OneToMany(
  //   () => ImpRelacionInventario,
  //   (impRelacionInventario) => impRelacionInventario.invDetMovimiento
  // )
  // impRelacionInventarios: ImpRelacionInventario[];

  // @ManyToOne(
  //   () => InvProducto,
  //   (invProducto) => invProducto.invDetMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_producto", referencedColumnName: "codProducto" },
  // ])
  // invProducto: InvProducto;

  // @ManyToOne(
  //   () => InvCabMovimiento,
  //   (invCabMovimiento) => invCabMovimiento.invDetMovimientos,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_movimiento", referencedColumnName: "codCabMovimiento" },
  // ])
  // invCabMovimiento: InvCabMovimiento;
}
