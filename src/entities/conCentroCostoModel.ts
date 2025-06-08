import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Entity("con_centro_costo")
export class ConCentroCostoModel {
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
    name: "cod_centro_costo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCentroCosto: number;

  @Column("varchar", { name: "abr_centro_costo", nullable: true, length: 5 })
  abrCentroCosto: string | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 40 })
  descripcion: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}