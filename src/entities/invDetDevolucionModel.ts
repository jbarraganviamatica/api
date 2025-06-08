import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
import { InvCabDevolucionModel } from "./invCabDevolucionModel";
import { InvCabMovimientoModel } from "./invCabMovimientoModel";

@Index("FK_MOV_EGRESO", ["codEmpresa", "codMovimientoEgreso"], {})
@Index("inv_det_devolucion_ibfk_2", ["codEmpresa", "codCabMovimiento"], {})
@Entity("inv_det_devolucion")
export class InvDetDevolucionModel {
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
    name: "cod_cab_devolucion"
  })
  codCabDevolucion: string;

  @Column("numeric", {
    primary: true,
    name: "cod_det_devolucion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetDevolucion: number;

  @Column("bigint", {
    name: "cod_cab_movimiento",
    nullable: true
  })
  codCabMovimiento: string | null;

  @Column("bigint", {
    name: "cod_cab_orden_compra",
    nullable: true
  })
  codCabOrdenCompra: string | null;

  @Column("numeric", {
    name: "cod_bodega",
    nullable: true,
    comment: "bodega de ingreso",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBodega: number | null;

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
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  stockActualBodega: number | null;

  @Column("numeric", {
    name: "cant_solicitada",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantSolicitada: number | null;

  @Column("numeric", {
    name: "cant_llegada",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantLlegada: number | null;

  @Column("numeric", {
    name: "cant_pendiente",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantPendiente: number | null;

  @Column("numeric", {
    name: "cant_devuelta",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantDevuelta: number | null;

  @Column("numeric", {
    name: "costo_antes_dscto",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  costoAntesDscto: number | null;

  @Column("numeric", {
    name: "costo_prod",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  costoProd: number | null;

  @Column("numeric", {
    name: "tot_descuentos",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  totDescuentos: number | null;

  @Column("numeric", { 
    name: "ICE", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  ice: number | null;

  @Column("numeric", {
    name: "IRBPNR",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  irbpnr: number | null;

  @Column("numeric", {
    name: "porc_descuentos",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  porcDescuentos: number | null;

  @Column("varchar", { name: "est_iva", nullable: true, length: 2 })
  estIva: string | null;

  @Column("bigint", {
    name: "cod_movimiento_egreso",
    nullable: true
  })
  codMovimientoEgreso: string | null;

  // @ManyToOne(
  //   () => InvCabDevolucionModel,
  //   (invCabDevolucion) => invCabDevolucion.invDetDevolucions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_devolucion", referencedColumnName: "codCabDevolucion" },
  // ])
  // invCabDevolucion: InvCabDevolucionModel;

  // @ManyToOne(
  //   () => InvCabMovimiento,
  //   (invCabMovimiento) => invCabMovimiento.invDetDevolucions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_movimiento", referencedColumnName: "codCabMovimiento" },
  // ])
  // invCabMovimiento: InvCabMovimiento;
}
