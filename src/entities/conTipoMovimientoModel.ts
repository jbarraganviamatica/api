import { Column, Entity, Index, OneToMany } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
// import { CajBankCabPlantilla } from "./CajBankCabPlantilla";
// import { ConCabPlantilla } from "./ConCabPlantilla";
// import { ConCabTransaccionAux } from "./ConCabTransaccionAux";

@Index("IND1CON_TIPO_MOVIMIENTO", ["codEmpresa"], {})
@Index("UNQ1CON_TIPO_MOVIMIENTO", ["codEmpresa", "codTipoMov"], {
  unique: true,
})
@Index("XIF1CON_TIPO_MOVIMIENTO", ["codEmpresa"], {})
@Index("XPKCON_TIPO_MOVIMIENTO", ["codEmpresa", "codTipoMov"], { unique: true })
@Entity("con_tipo_movimiento")
export class ConTipoMovimientoModel {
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
    name: "cod_tipo_mov",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoMov: number;

  @Column("varchar", { name: "nom_tipo_mov", nullable: true, length: 60 })
  nomTipoMov: string | null;

  @Column("varchar", { name: "abr_tipo_mov", nullable: true, length: 4 })
  abrTipoMov: string | null;

  @Column("varchar", { name: "tip_movimiento", nullable: true, length: 1 })
  tipMovimiento: string | null;

  @Column("numeric", {
    name: "secuencia_movimiento",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secuenciaMovimiento: number | null;

  @Column("numeric", { 
    name: "anio", 
    nullable: true, 
    precision: 4, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  anio: number | null;

  @Column("numeric", {
    name: "cod_modulo",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codModulo: number | null;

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

  @Column("varchar", { name: "est_tipo_movimiento", nullable: true, length: 1 })
  estTipoMovimiento: string | null;

  // @OneToMany(
  //   () => CajBankCabPlantilla,
  //   (cajBankCabPlantilla) => cajBankCabPlantilla.conTipoMovimiento
  // )
  // cajBankCabPlantillas: CajBankCabPlantilla[];

  // @OneToMany(
  //   () => ConCabPlantilla,
  //   (conCabPlantilla) => conCabPlantilla.conTipoMovimiento
  // )
  // conCabPlantillas: ConCabPlantilla[];

  // @OneToMany(
  //   () => ConCabTransaccionAux,
  //   (conCabTransaccionAux) => conCabTransaccionAux.conTipoMovimiento
  // )
  // conCabTransaccionAuxes: ConCabTransaccionAux[];
}
