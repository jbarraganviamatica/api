import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
  } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
//   import { CajBankBlockBlindado } from "./CajBankBlockBlindado";
//   import { CajBankTarjetaCredito } from "./CajBankTarjetaCredito";
//   import { FidClienteReferenciaBancaria } from "./FidClienteReferenciaBancaria";
//   import { SegEmpresa } from "./SegEmpresa";
//   import { SegBancoConPlanCuenta } from "./SegBancoConPlanCuenta";
  
  @Index("cod_banco", ["codBanco"], {})
  @Index("cod_banco_2", ["codBanco"], {})
  @Index("XIF1SEG_BANCO", ["codEmpresa"], {})
  @Index("XPKSEG_BANCO", ["codEmpresa", "codBanco"], { unique: true })
  @Entity("seg_banco")
  export class SegBancoModel {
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
      name: "cod_banco",
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codBanco: number;
  
    @Column("varchar", { name: "nom_banco", nullable: true, length: 50 })
    nomBanco: string | null;
  
    @Column("varchar", { name: "siglas_banco", nullable: true, length: 4 })
    siglasBanco: string | null;
  
    @Column("numeric", {
      name: "cod_formato_cheque",
      nullable: true,
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codFormatoCheque: number | null;
  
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
  
    @Column("char", { name: "est_banco", nullable: true, length: 1 })
    estBanco: string | null;
  
    @Column("varchar", {
      name: "cod_super",
      nullable: true,
      comment: "codigo de la entidad en la super de bancos",
      length: 10,
    })
    codSuper: string | null;
  
    @Column("datetime", { name: "fec_ult_sync", nullable: true })
    fecUltSync: Date | null;
  
    @Column("decimal", {
      name: "id_proceso_sync",
      nullable: true,
      precision: 8,
      scale: 0,
    })
    idProcesoSync: string | null;
  
    @Column("decimal", {
      name: "estado_sync",
      nullable: true,
      precision: 2,
      scale: 0,
    })
    estadoSync: string | null;
  
    @Column("varchar", { name: "ruc_banco", nullable: true, length: 15 })
    rucBanco: string | null;
  
    // @OneToMany(
    //   () => CajBankBlockBlindado,
    //   (cajBankBlockBlindado) => cajBankBlockBlindado.segBanco
    // )
    // cajBankBlockBlindados: CajBankBlockBlindado[];
  
    // @OneToMany(
    //   () => CajBankTarjetaCredito,
    //   (cajBankTarjetaCredito) => cajBankTarjetaCredito.segBanco
    // )
    // cajBankTarjetaCreditos: CajBankTarjetaCredito[];
  
    // @OneToMany(
    //   () => CajBankTarjetaCredito,
    //   (cajBankTarjetaCredito) => cajBankTarjetaCredito.segBanco2
    // )
    // cajBankTarjetaCreditos2: CajBankTarjetaCredito[];
  
    // @OneToMany(
    //   () => FidClienteReferenciaBancaria,
    //   (fidClienteReferenciaBancaria) => fidClienteReferenciaBancaria.segBanco
    // )
    // fidClienteReferenciaBancarias: FidClienteReferenciaBancaria[];
  
    // @ManyToOne(() => SegEmpresa, (segEmpresa) => segEmpresa.segBancos, {
    //   onDelete: "NO ACTION",
    //   onUpdate: "NO ACTION",
    // })
    // @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
    // codEmpresa2: SegEmpresa;
  
    // @OneToMany(
    //   () => SegBancoConPlanCuenta,
    //   (segBancoConPlanCuenta) => segBancoConPlanCuenta.codBanco2
    // )
    // segBancoConPlanCuentas: SegBancoConPlanCuenta[];
  
    // @OneToMany(
    //   () => SegBancoConPlanCuenta,
    //   (segBancoConPlanCuenta) => segBancoConPlanCuenta.idEmpresaBanco2
    // )
    // segBancoConPlanCuentas2: SegBancoConPlanCuenta[];
  }