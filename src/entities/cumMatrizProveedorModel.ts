import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_proveedor")
export class CumMatrizProveedorModel {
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

  @Column("int", {
    name: "cod_procedimiento_recomendado",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codProcedimientoRecomendado: number | null;

  @Column("numeric", {
    name: "calificacion_riesgo_sin_controles",
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  calificacionRiesgoSinControles: number | null;

  @Column("numeric", {
    name: "valoracion_controles_aplicados",
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  valoracionControlesAplicados: number | null;

  @Column("numeric", {
    name: "calificacion_riesgo_con_controles",
    precision: 5,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper(),
  })
  calificacionRiesgoConControles: number | null;

  @Column("numeric", {
    name: "cod_persona",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codPersona: number | null;

  @Column("numeric", {
    name: "cod_proveedor",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codProveedor: number | null;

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

  @Column("char", { name: "justificacion_alerta", nullable: true, length: 1 })
  justificacionAlerta: string | null;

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

  @Column("int", {
    name: "cod_nivel_riesgo_sin_controles",
    nullable: true,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codNivelRiesgoSinControles: number | null;

  @Column("int", {
    name: "cod_procedimiento_recomendado_sin_controles",
    nullable: true,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codProcedimientoRecomendadoSinControles: number | null;

  @Column("int", {
    name: "cod_valoracion_controles_aplicados",
    nullable: true,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codValoracionControlesAplicados: number | null;

  @Column("int", {
    name: "cod_nivel_riesgo_con_controles",
    nullable: true,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codNivelRiesgoConControles: number | null;
}
