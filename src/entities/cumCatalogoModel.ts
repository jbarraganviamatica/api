import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_catalogo")
export class CumCatalogoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_catalogo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCatalogo: number;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_catalogo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoCatalogo: number;

  @Column("varchar", { name: "descripcion", nullable: true, length: 255 })
  descripcion: string | null;

  @Column("numeric", {
    name: "valoracion",
    nullable: true,
    precision: 10,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valoracion: number | null;

  @Column("varchar", { name: "cod_adicional", nullable: true, length: 25 })
  codAdicional: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
