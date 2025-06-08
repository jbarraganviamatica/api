import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { InvProducto } from "./InvProducto";
// import { InvUbicacion } from "./InvUbicacion";

@Index("XIF3INV_PROD_UBICACION", ["codEmpresa", "codUbicacion"], {})
@Index("XIF4INV_PROD_UBICACION", ["codEmpresa", "codProducto"], {})
@Index(
  "XPKINV_PROD_UBICACION",
  ["codEmpresa", "codProducto", "codMatriz", "codBodega", "codUbicacion"],
  { unique: true }
)
@Entity("inv_prod_ubicacion")
export class InvProdUbicacionModel {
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
    name: "cod_producto",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codProducto: number;

  @Column("numeric", {
    primary: true,
    name: "cod_matriz",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMatriz: number;

  @Column("numeric", {
    primary: true,
    name: "cod_bodega",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBodega: number;

  @Column("numeric", {
    primary: true,
    name: "cod_ubicacion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUbicacion: number;

  @Column("varchar", { name: "mascara_ubicacion", nullable: true, length: 40 })
  mascaraUbicacion: string | null;

  @Column("numeric", { 
    name: "stock", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  stock: number | null;

  @Column("datetime", { name: "fec_ult_conteo", nullable: true })
  fecUltConteo: Date | null;

  @Column("numeric", {
    name: "conteo",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  conteo: number | null;

  @Column("datetime", { name: "fec_conteo", nullable: true })
  fecConteo: Date | null;

  @Column("char", {
    name: "est_prod_ubicacion",
    nullable: true,
    comment: "LETRA D=DISPONIBLE /  O = OCUPADO  /I=INACTIVO",
    length: 1,
  })
  estProdUbicacion: string | null;

  @Column("numeric", {
    name: "cant_a_ubicar",
    nullable: true,
    precision: 15,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantAUbicar: number | null;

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

  // @ManyToOne(
  //   () => InvProducto,
  //   (invProducto) => invProducto.invProdUbicacions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_producto", referencedColumnName: "codProducto" },
  // ])
  // invProducto: InvProducto;

  // @ManyToOne(
  //   () => InvUbicacion,
  //   (invUbicacion) => invUbicacion.invProdUbicacions,
  //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  // )
  // @JoinColumn([
  //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
  //   { name: "cod_ubicacion", referencedColumnName: "codUbicacion" },
  // ])
  // invUbicacion: InvUbicacion;
}
