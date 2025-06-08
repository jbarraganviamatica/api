import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("sri_impuesto_renta")
export class SriImpuestoRentaModel {
  @Column("numeric", {
    primary: true,
    name: "periodo",
    precision: 4,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  periodo: number;

  @Column("bigint", {
    primary: true,
    name: "fraccion_desde",
  })
  fraccionDesde: string | null;

  @Column("bigint", {
    primary: true,
    name: "fraccion_hasta",
  })
  fraccionHasta: string | null;

   @Column("bigint", {
    primary: true,
    name: "retencion_fraccion_basica",
  })
  retencionFraccionBasica: string | null;

  @Column("numeric", {
    primary: true,
    name: "retencion_excedente",
    precision: 7,
    scale: 4,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  retencionExcedente: number | null;

}
