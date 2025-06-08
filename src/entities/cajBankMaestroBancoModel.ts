import { Column, Entity, Index, OneToMany } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

// import { CajBankCabConciliacion } from "./CajBankCabConciliacion";
// import { CajBankChequera } from "./CajBankChequera";
// import { CajBankMovimientosBancos } from "./CajBankMovimientosBancos";

@Index("XIF1CAJ_BANK_MAESTRO_BANCOS", ["codEmpresa"], {})
@Index("XPKCAJ_BANK_MAESTRO_BANCOS", ["codEmpresa", "codMaestroBancos"], {
  unique: true,
})
@Entity("caj_bank_maestro_bancos")
export class CajBankMaestroBancosModel {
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
    name: "cod_banco",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBanco: number | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("varchar", { name: "nom_rubro", nullable: true, length: 50 })
  nomRubro: string | null;

  @Column("numeric", {
    name: "nro_cuenta_bancaria",
    nullable: true,
    precision: 15,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  nroCuentaBancaria: number | null;

  @Column("numeric", {
    name: "saldo_nota_debito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoNotaDebito: number | null;

  @Column("numeric", {
    name: "saldo_nota_credito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoNotaCredito: number | null;

  @Column("numeric", {
    name: "saldo_cheque",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoCheque: number | null;

  @Column("numeric", {
    name: "saldo_deposito",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldoDeposito: number | null;

  @Column("numeric", {
    name: "cant_nota_debito",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantNotaDebito: number | null;

  @Column("numeric", {
    name: "cant_nota_credito",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantNotaCredito: number | null;

  @Column("numeric", {
    name: "cant_cheque",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantCheque: number | null;

  @Column("numeric", {
    name: "cant_deposito",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  cantDeposito: number | null;

  @Column("numeric", { 
    name: "total", 
    nullable: true, 
    precision: 15, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  total: number | null;

  @Column("varchar", { name: "nom_reporte", nullable: true, length: 40 })
  nomReporte: string | null;

  @Column("date", { name: "fec_apertura", nullable: true })
  fecApertura: string | null;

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

  @Column("char", {
    name: "tipo_cuenta",
    nullable: true,
    comment: "A= ahorro   C=corriente    E= emisor",
    length: 1,
  })
  tipoCuenta: string | null;

  @Column("char", { name: "localidad_cuenta", nullable: true, length: 1 })
  localidadCuenta: string | null;

  @Column("numeric", {
    name: "monto_inicial",
    nullable: true,
    precision: 15,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  montoInicial: number | null;

  @Column("char", { name: "estado_maestro_ban", nullable: true, length: 1 })
  estadoMaestroBan: string | null;

//   @OneToMany(
//     () => CajBankCabConciliacion,
//     (cajBankCabConciliacion) => cajBankCabConciliacion.cajBankMaestroBancos
//   )
//   cajBankCabConciliacions: CajBankCabConciliacion[];

//   @OneToMany(
//     () => CajBankChequera,
//     (cajBankChequera) => cajBankChequera.cajBankMaestroBancos
//   )
//   cajBankChequeras: CajBankChequera[];

//   @OneToMany(
//     () => CajBankMovimientosBancos,
//     (cajBankMovimientosBancos) => cajBankMovimientosBancos.cajBankMaestroBancos
//   )
//   cajBankMovimientosBancos: CajBankMovimientosBancos[];
}