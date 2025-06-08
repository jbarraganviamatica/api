import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("sri_tipo_retencion")
export class SriTipoRetencionModel {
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
    name: "cod_tipo_retencion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoRetencion: number;

  @Column("varchar", { name: "descripcion_tipo_ret", nullable: true, length: 40 })
  descripcionTipoRet: string | null;

  @Column("char", { name: "abreviacion", nullable: true, length: 4 })
  abreviacion: string | null;

  @Column("char", { name: "est_retencion", nullable: true, length: 1 })
  estRetencion: string | null;

  @Column("numeric", {
    primary: true,
    name: "cod_sri_tipo_retencion",
    precision: 6,
    scale: 0,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSriTipoRetencion: number;

}
