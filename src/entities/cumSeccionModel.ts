import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_seccion")
export class CumSeccionModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "cod_seccion",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codSeccion: number;

  @Column("varchar", { name: "nombre", nullable: true, length: 255 })
  nombre: string | null;

  @Column("varchar", { name: "tipo_ficha", nullable: true, length: 1 })
  tipoFicha: string | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
