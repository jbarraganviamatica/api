import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_pais")
export class CumPaisModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "cod_pais",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPais: number;

  @Column("varchar", { name: "nombre", nullable: true, length: 255 })
  nombre: string | null;

  @Column("numeric", {
    name: "valor_riesgo",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valorRiesgo: number | null;

  @Column("numeric", {
    name: "cod_pais_erp",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPaisErp: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("varchar", { name: "abr_pais", nullable: true, length: 3 })
  abrPais: string | null;

  @Column("varchar", { name: "abr_nacionalidad", nullable: true, length: 3 })
  abrNacionalidad: string | null;
}
