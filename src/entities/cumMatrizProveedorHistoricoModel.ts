import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_proveedor_historico")
export class CumMatrizProveedorHistoricoModel {
  @Column("bigint", {
    primary: true,
    name: "cod_matriz",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMatriz: number;

  @Column("int", {
    primary: true,
    name: "sec_historico",
    transformer: new ColumnNumericTransformerHelper(),
  })
  secHistorico: number | null;

  @Column("varchar", { name: "ruta_archivo", nullable: true, length: 255 })
  rutaArchivo: string | null;

  @Column("numeric", {
    name: "cod_usuario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuario: number | null;

  @Column("datetime", { name: "fecha_actualizacion", nullable: true })
  fechaActualizacion: Date | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
