import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_actividad")
export class CumActividadModel {
  @PrimaryGeneratedColumn()
  @Column("int", {
    primary: true,
    name: "cod_actividad",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codActividad: number;

  @Column("varchar", { name: "codigo", nullable: true, length: 8 })
  codigo: string | null;

  @Column("text", { name: "descripcion", nullable: true })
  descripcion: string | null;

  @Column("text", {
    name: "descripcion_combinacion",
    nullable: true,
  })
  descripcionCombinacion: string | null;

  @Column("numeric", {
    name: "valor",
    nullable: true,
    precision: 10,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valor: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
