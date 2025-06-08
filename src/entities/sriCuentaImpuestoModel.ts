import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("sri_cuenta_impuesto")
export class SriCuentaImpuestoModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_impuesto",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codImpuesto: number;

  @Column("varchar", { name: "descripcion", nullable: true, length: 150 })
  descripcion: string | null;

  @Column("varchar", { name: "porcentaje", nullable: true, length: 4 })
  porcentaje: string | null;

  @Column("numeric", {
    name: "cod_tipo_impuesto",
    nullable: true,
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoImpuesto: number | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCuenta: number | null;

  @Column("varchar", { name: "tipo_impuesto", nullable: true, length: 1 })
  tipoImpuesto: string | null;

  @Column("varchar", { name: "ajuste_temporal", nullable: true, length: 1 })
  ajusteTemporal: string | null;

  @Column("numeric", {
    name: "cod_tipo_impuesto_relacionado",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codTipoImpuestoRelacionado: number | null;
}
