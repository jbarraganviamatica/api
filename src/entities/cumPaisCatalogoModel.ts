import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_pais_catalogo")
export class CumPaisCatalogoModel {
  @Column("int", {
    primary: true,
    name: "cod_pais",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPais: number;

  @Column("int", {
    primary: true,
    name: "cod_catalogo",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCatalogo: number | null;

  @Column("numeric", {
    name: "valor_riesgo",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorRiesgo: number | null;
}
