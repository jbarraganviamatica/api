import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { InvDetMovimientoLote } from "./InvDetMovimientoLote";
// import { InvProducto } from "./InvProducto";

@Index("XIF2INV_PRODUCTO_LOTE", ["codEmpresa", "codProducto"], {})
@Entity("inv_producto_lote")
export class InvProductoLoteModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_lote",
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codLote: number;

  @Column("numeric", { 
    name: "cod_bodega", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codBodega: number;

  @Column("numeric", { 
    name: "cod_producto", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProducto: number;

  @Column("varchar", { name: "num_lote", length: 20 })
  numLote: string;

  @Column("numeric", { 
    name: "costo", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper() 
  })
  costo: number | null;

  @Column("date", { name: "fec_caducidad", nullable: true })
  fecCaducidad: string | null;

  @Column("numeric", { 
    name: "stock", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper() 
  })
  stock: number | null;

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

  // @OneToMany(
  //   () => InvDetMovimientoLote,
  //   (invDetMovimientoLote) => invDetMovimientoLote.invProductoLote
  // )
  // invDetMovimientoLotes: InvDetMovimientoLote[];

  // @ManyToOne(() => InvProducto, (invProducto) => invProducto.invProductoLotes, {
  //   onDelete: "NO ACTION",
  //   onUpdate: "NO ACTION",
  // })
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_producto", referencedColumnName: "codProducto" },
  // ])
  // invProducto: InvProducto;
}