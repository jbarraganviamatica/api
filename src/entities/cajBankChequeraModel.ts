import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';
// import { CajBankMaestroBancos } from "./CajBankMaestroBancos";

@Index("XIF2CAJ_BANK_CHEQUERA", ["codEmpresa", "codMaestroBancos"], {})
@Entity("caj_bank_chequera")
export class CajBankChequeraModel {
  @Column("numeric", {
    primary: true,
    name: "cod_chequera",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codChequera: number;

  @Column("numeric", {
    primary: true,
    name: "nro_cuenta_bancaria",
    precision: 15,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroCuentaBancaria: number;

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
    name: "cod_maestro_bancos",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codMaestroBancos: number;

  @Column("numeric", {
    name: "nro_serie_inicial",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroSerieInicial: number | null;

  @Column("numeric", {
    name: "nro_serie_final",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroSerieFinal: number | null;

  @Column("numeric", {
    name: "nro_actual",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroActual: number | null;

  @Column("char", { name: "estado_cheque", nullable: true, length: 1 })
  estadoCheque: string | null;

  @Column("numeric", {
    name: "saldo_inicial",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoInicial: number | null;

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

//   @ManyToOne(
//     () => CajBankMaestroBancos,
//     (cajBankMaestroBancos) => cajBankMaestroBancos.cajBankChequeras,
//     { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
//   )
//   @JoinColumn([
//     { name: "cod_empresa", referencedColumnName: "codEmpresa" },
//     { name: "cod_maestro_bancos", referencedColumnName: "codMaestroBancos" },
//   ])
//   cajBankMaestroBancos: CajBankMaestroBancos;
}