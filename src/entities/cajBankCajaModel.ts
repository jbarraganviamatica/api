import {
  Column,
  Entity,
  Index,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index("FK_caj_bank_caja_seg_usuario", ["codUsuario"], {})
@Index("XIF1CAJ_BANK_CAJA", ["codEmpresa"], {})
@Index("XIF2CAJ_BANK_CAJA", ["codCuenta", "codEmpresa"], {})
@Index("XPKCAJ_BANK_CAJA", ["codEmpresa", "codCaja"], { unique: true })
@Entity("caj_bank_caja")
export class CajBankCajaModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    comment: "hace referencia al codigo de la empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    primary: true,
    name: "cod_caja",
    comment: "secuencia incrementable generada por seg_empresa_parametro",
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCaja: number;

  @Column("varchar", {
    name: "nom_caja",
    nullable: true,
    comment:
      "nombre de idenficacion de la caja sera el mismo nombre con el q se creara asociara la cta contable relacionada a la caja chica",
    length: 100,
  })
  nomCaja: string | null;

  @Column("numeric", { 
    name: "cod_usuario", 
    precision: 6, 
    scale: 0,
    transformer: new ColumnNumericTransformerHelper() 
  })
  codUsuario: number;

  @Column("numeric", {
    name: "valor_inicial",
    nullable: true,
    comment: "secuencia incrementable generada por seg_empresa_parametro",
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorInicial: number | null;

  @Column("numeric", {
    name: "cod_moneda",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMoneda: number | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("char", { name: "est_flujo_caja", nullable: true, length: 1 })
  estFlujoCaja: string | null;

  @Column("datetime", {
    name: "fec_ingreso",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha ingreso",
  })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    comment: "DATOS DE AUDITORIA cod usuario que ingreso",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", {
    name: "fec_actualiza",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha de actualizacion del registro",
  })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    comment: "DATOS DE AUDITORIA fecha del actualizacion del registro",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("char", { name: "est_caja", nullable: true, length: 1 })
  estCaja: string | null;

  @Column("numeric", {
    name: "cod_cta_plan",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCtaPlan: number | null;

  @Column("enum", { name: "tipo_caja", nullable: true, enum: ["COB", "CHC"] })
  tipoCaja: "COB" | "CHC" | null;

  @Column("numeric", {
    name: "min_vale",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  minVale: number | null;

  @Column("numeric", {
    name: "max_vale",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  maxVale: number | null;

  @Column("numeric", {
    name: "valor_actual",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  valorActual: number | null;

  @Column("numeric", {
    name: "max_caja",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  maxCaja: number | null;

  @Column("numeric", {
    name: "saldo_anterior",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoAnterior: number | null;

  @Column("date", { name: "fec_ult_cierre", nullable: true })
  fecUltCierre: string | null;

  @Column("int", { name: "sec_nro_vale", nullable: true })
  secNroVale: number | null;

}