import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_seccion_catalogo")
export class CumSeccionCatalogoModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "sec_seccion_catalogo",
    transformer: new ColumnNumericTransformerHelper(),
  })
  secSeccionCatalogo: number;

  @Column("int", {
    name: "cod_seccion",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSeccion: number;

  @Column("varchar", { name: "tipo_catalogo", nullable: true, length: 1 })
  tipoCatalogo: string | null;

  @Column("numeric", {
    name: "cod_catalogo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCatalogo: number | null;

  @Column("numeric", {
    name: "orden",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  orden: number | null;

  @Column("numeric", {
    name: "ponderacion",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  ponderacion: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("varchar", { name: "etiqueta", nullable: true, length: 60 })
  etiqueta: string | null;
}
