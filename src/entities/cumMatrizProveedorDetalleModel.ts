import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_proveedor_detalle")
export class CumMatrizProveedorDetalleModel {
  @Column("bigint", {
    primary: true,
    name: "cod_matriz",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMatriz: number;

  @Column("int", {
    primary: true,
    name: "cod_seccion",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSeccion: number | null;

  @Column("int", {
    primary: true,
    name: "sec_detalle",
    transformer: new ColumnNumericTransformerHelper(),
  })
  secDetalle: number | null;

  @Column("int", {
    name: "cod_seccion_catalogo",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSeccionCatalogo: number | null;

  @Column("varchar", { name: "tipo_catalogo", nullable: true, length: 1 })
  tipoCatalogo: string | null;

  @Column("int", {
    name: "cod_catalogo",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCatalogo: number | null;

  @Column("int", {
    name: "cod_pais",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPais: number | null;

  @Column("int", {
    name: "cod_ciudad",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCiudad: number | null;

  @Column("int", {
    name: "cod_actividad",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codActividad: number | null;

  @Column("numeric", {
    name: "valoracion",
    precision: 5,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valoracion: number | null;

  @Column("numeric", {
    name: "puntaje",
    precision: 5,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  puntaje: number | null;

  @Column("numeric", {
    name: "ponderacion",
    precision: 5,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  ponderacion: number | null;
}
