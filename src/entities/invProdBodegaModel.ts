import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { InvBodega } from "./InvBodega";
// import { InvProducto } from "./InvProducto";
// import { InvProdBodegaDivisas } from "./InvProdBodegaDivisas";

@Index("XIF2INV_PROD_BODEGA", ["codBodega", "codEmpresa"], {})
@Index("XIF3INV_PROD_BODEGA", ["codEmpresa", "codProducto"], {})
@Index("XPKINV_PROD_BODEGA", ["codEmpresa", "codBodega", "codProducto"], {
  unique: true,
})
@Entity("inv_prod_bodega")
export class InvProdBodegaModel {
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
    name: "cod_bodega",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBodega: number;

  @Column("numeric", {
    primary: true,
    name: "cod_producto",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProducto: number;

  @Column("numeric", { 
    name: "stock", 
    nullable: true, 
    precision: 14, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper() 
  })
  stock: number | null;

  @Column("numeric", {
    name: "ult_costo",
    nullable: true,
    comment: "ultimo costo del producto cada vez que ingresa de una compra",
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  ultCosto: number | null;

  @Column("numeric", {
    name: "costo",
    nullable: true,
    comment: "Costo total",
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  costo: number | null;

  @Column("numeric", { 
    name: "min", 
    nullable: true, 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  min: number | null;

  @Column("numeric", { 
    name: "max", 
    nullable: true, 
    precision: 10, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  max: number | null;

  @Column("numeric", {
    name: "stock_consignacion",
    nullable: true,
    precision: 14,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  stockConsignacion: number | null;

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

  // @ManyToOne(() => InvBodega, (invBodega) => invBodega.invProdBodegas, {
  //   onDelete: "NO ACTION",
  //   onUpdate: "NO ACTION",
  // })
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_bodega", referencedColumnName: "codBodega" },
  // ])
  // invBodega: InvBodega;

  // @ManyToOne(() => InvProducto, (invProducto) => invProducto.invProdBodegas, {
  //   onDelete: "NO ACTION",
  //   onUpdate: "NO ACTION",
  // })
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_producto", referencedColumnName: "codProducto" },
  // ])
  // invProducto: InvProducto;

  // @OneToOne(
  //   () => InvProdBodegaDivisas,
  //   (invProdBodegaDivisas) => invProdBodegaDivisas.invProdBodega
  // )
  // invProdBodegaDivisas: InvProdBodegaDivisas;
}
