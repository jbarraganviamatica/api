import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("sri_tipo_impuesto")
export class SriTipoImpuestoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 4,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_tipo_impuesto",
    precision: 4,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoImpuesto: number;

  @Column("varchar", { name: "descripcion_tipo_imp", nullable: true, length: 40 })
  descripcionTipoImp: string | null;

  @Column("char", { name: "est_impuesto", nullable: true, length: 1 })
  estImpuesto: string | null;

}
