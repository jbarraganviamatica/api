import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("conf_fraccion_ret_dividendos_det")
export class ConfFraccionRetDividendosDetModel {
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
    name: "cod_fraccion_ret_dividendo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codFraccionRetDividendo: number;

  @Column("numeric", {
    primary: true,
    name: "cod_det_fraccion_ret_dividendo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDetFraccionRetDividendo: number;

  @Column("numeric", {
    name: "valor_desde",
    nullable: true,
    precision: 18,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorDesde: number | null;

  @Column("numeric", {
    name: "valor_hasta",
    nullable: true,
    precision: 18,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorHasta: number | null;

  @Column("numeric", {
    name: "imp_frac_basico",
    nullable: true,
    comment: "Impuesto Fraccion Basico",
    precision: 18,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  impFracBasico: number | null;

  @Column("numeric", {
    name: "imp_frac_excedente",
    nullable: true,
    precision: 6,
    scale: 4,
    transformer: new ColumnNumericTransformerHelper()
  })
  impFracExcedente: number | null;
}
