import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_empleado")
export class CumMatrizEmpleadoModel {
  @PrimaryGeneratedColumn()
  @Column("bigint", {
    primary: true,
    name: "cod_matriz",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMatriz: number;

  @Column("numeric", {
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number | null;

  @Column("numeric", {
    name: "cod_cargo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codCargo: number | null;

  @Column("numeric", {
    name: "cod_persona",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPersona: number | null;

  @Column("numeric", {
    name: "cod_empleado",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpleado: number | null;

  @Column("varchar", {
    name: "nombre_razon_social",
    nullable: true,
    length: 255,
  })
  nombreRazonSocial: string | null;

  @Column("char", { name: "tipo_identificacion", nullable: true, length: 2 })
  tipoIdentificacion: string | null;

  @Column("varchar", { name: "num_identificacion", nullable: true, length: 13 })
  numIdentificacion: string | null;

  @Column("char", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("date", { name: "fec_nacimiento", nullable: true })
  fecNacimiento: Date | null;

  @Column("datetime", { name: "fec_creacion", nullable: true })
  fecCreacion: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codUsuarioAct: number | null;
}
