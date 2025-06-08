import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("cum_matriz_cliente_inf_economica")
export class CumMatrizClienteInfEconomicaModel {
  @Column("bigint", {
    primary: true,
    name: "cod_matriz",
    transformer: new ColumnNumericTransformerHelper(),
  })
  codMatriz: number;

  @Column("numeric", {
    primary: true,
    name: "periodo",
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  periodo: number | null;

  @Column("numeric", {
    name: "ingreso_relacion_dependencia",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  ingresoRelacionDependencia: number | null;

  @Column("numeric", {
    name: "otros_ingresos",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  otrosIngresos: number | null;

  @Column("numeric", {
    name: "ingreso_relacion_dependencia_conyuge",
    precision: 18,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  ingresoRelacionDependenciaConyuge: number | null;

  @Column("numeric", {
    name: "otros_ingresos_conyuge",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  otrosIngresosConyuge: number | null;

  @Column("numeric", {
    name: "gastos",
    precision: 18,
    scale: 2,
    default: () => 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  gastos: number | null;

  @Column("numeric", {
    name: "total_activos",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalActivos: number | null;

  @Column("numeric", {
    name: "total_pasivos",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  totalPasivos: number | null;

  @Column("numeric", {
    name: "ratio_solvencia",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  ratioSolvencia: number | null;

  @Column("numeric", {
    name: "capacidad_endeudamiento",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  capacidadEndeudamiento: number | null;

  @Column("numeric", {
    name: "ratio_endeudamiento",
    precision: 18,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  ratioEndeudamiento: number | null;

  @Column("varchar", { name: "otros_ingresos_mayor_a_ingresos", nullable: true, length: 1 })
  otrosIngresosMayorAIngresos: string | null;

  @Column("varchar", { name: "otros_ingresos_conyuge_mayor_a_ingresos", nullable: true, length: 1 })
  otrosIngresosConyugeMayorAIngresos: string | null;

  @Column("varchar", { name: "patrimonio_declarado_excede_proyectado", nullable: true, length: 1 })
  patrimonioDeclaradoExcedeProyectado: string | null;

  @Column("varchar", { name: "gastos_mayor_ingresos", nullable: true, length: 1 })
  gastosMayorIngresos: string | null;
  
}
