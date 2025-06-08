import { Column, Entity, Index } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index("XIF1CON_PERIODO_CONTABLE", ["codEmpresa"], {})
@Index("XPKCON_PERIODO_CONTABLE", ["codSecPeriodo", "codEmpresa"], {
  unique: true,
})
@Entity("con_periodo_contable")
export class ConPeriodoContableModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 8,
    scale: 0,
    default: () => "'0'",
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_sec_periodo",
    precision: 8,
    scale: 0,
    default: () => "'0'",
    transformer: new ColumnNumericTransformerHelper()
  })
  codSecPeriodo: number;

  @Column("date", { name: "fec_ini_periodo" })
  fecIniPeriodo: string;

  @Column("date", { name: "fec_fin_periodo" })
  fecFinPeriodo: string;

  @Column("char", { name: "est_periodo", nullable: true, length: 1 })
  estPeriodo: string | null;

  @Column("numeric", {
    name: "utilidad_perdida",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  utilidadPerdida: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;
}