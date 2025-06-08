import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_proveedor_controles")
export class CumMatrizProveedorControlesModel {
  @Column("int", {
    primary: true,
    name: "cod_matriz",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMatriz: number;

  @Column("int", {
    primary: true,
    name: "cod_control",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codControl: number;

  @Column("varchar", { name: "adjunto", nullable: true, length: 255 })
  adjunto: string | null;

  @Column("numeric", {
    name: "valoracion",
    nullable: true,
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valoracion: number | null;

}
