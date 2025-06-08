import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { InvDetMovimiento } from "./InvDetMovimiento";
// import { InvProductoLote } from "./InvProductoLote";

@Index("fk_inv_mov_lote", ["codEmpresa", "codLote"], {})
@Entity("inv_det_movimiento_lote")
export class InvDetMovimientoLoteModel {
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
    name: "cod_cab_movimiento"
  })
  codCabMovimiento: string;

  @Column("numeric", {
    primary: true,
    name: "cod_det_movimiento",
    precision: 16,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetMovimiento: number;

  @Column("numeric", {
    primary: true,
    name: "cod_lote",
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codLote: number;

  @Column("numeric", {
    name: "cantidad",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantidad: number | null;

  // @ManyToOne(
  //   () => InvDetMovimiento,
  //   (invDetMovimiento) => invDetMovimiento.invDetMovimientoLotes,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_cab_movimiento", referencedColumnName: "codCabMovimiento" },
  //   { name: "cod_det_movimiento", referencedColumnName: "codDetMovimiento" },
  // ])
  // invDetMovimiento: InvDetMovimiento;

  // @ManyToOne(
  //   () => InvProductoLote,
  //   (invProductoLote) => invProductoLote.invDetMovimientoLotes,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_lote", referencedColumnName: "codLote" },
  // ])
  // invProductoLote: InvProductoLote;
}
