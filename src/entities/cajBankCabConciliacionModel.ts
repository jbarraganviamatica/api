import {
    Column,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
  } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';
//   import { CajBankMaestroBancos } from "./CajBankMaestroBancos";
//   import { CajBankDetConciliacion } from "./CajBankDetConciliacion";
  
  @Index(
    "fk_caj_bank_cab_conciliacion_caj_bank_maestro_bancos1",
    ["codEmpresa", "codMaestroBancos"],
    {}
  )
  @Index(
    "fk_caj_bank_cab_conciliacion_caj_bank_maestro_bancos1_idx",
    ["codMaestroBancos", "codEmpresa"],
    {}
  )
  @Index("XPKCAJ_BANK_CAB_CONCILIACION", ["codEmpresa", "codCabConciliacion"], {
    unique: true,
  })
  @Entity("caj_bank_cab_conciliacion")
  export class CajBankCabConciliacionModel {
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
      name: "cod_cab_conciliacion",
      comment:
        "hace referencia al codigo de la cabecera de la conciliacion bancaria para asociar los detalles",
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codCabConciliacion: number;
  
    @Column("date", {
      name: "fecha_conci_ant",
      nullable: true,
      comment: "fecha dela ultima conciliacion",
    })
    fechaConciAnt: string | null;
  
    @Column("date", {
      name: "fec_corte",
      nullable: true,
      comment: "fecha en que se realizo la conciliacion",
    })
    fecCorte: string | null;
  
    @Column("numeric", {
      name: "cod_maestro_bancos",
      comment:
        "relacion con maestro de bancos para poder obtener los datos de la cuenta bancaria y el cod de banco",
      precision: 6,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codMaestroBancos: number;
  
    @Column("numeric", {
      name: "saldo_ult_conciliacion",
      nullable: true,
      precision: 16,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    saldoUltConciliacion: number | null;
  
    @Column("numeric", {
      name: "saldo_libros",
      nullable: true,
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    saldoLibros: number | null;
  
    @Column("numeric", {
      name: "saldo_bancos",
      nullable: true,
      comment:
        "sumatoria de todos lo movimeintos bancarios dentro de rango de fechas de la ultima conciliacion con la fecha de corte de la conciliaicon ",
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    saldoBancos: number | null;
  
    @Column("numeric", {
      name: "diferencia",
      nullable: true,
      comment: "resta entre saldo_libros - saldo_bancos",
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    diferencia: number | null;
  
    @Column("varchar", {
      name: "notas",
      nullable: true,
      comment: "algun comentario o descripcion de la conciliacion",
      length: 150,
    })
    notas: string | null;
  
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
  
    @Column("char", { name: "est_conciliacion", nullable: true, length: 1 })
    estConciliacion: string | null;
  
    @Column("date", { name: "fec_emision", nullable: true })
    fecEmision: string | null;
  
    @Column("numeric", {
      name: "cre_deb_no_registrados",
      nullable: true,
      precision: 15,
      scale: 2,
      transformer: new ColumnNumericTransformerHelper()
    })
    creDebNoRegistrados: number | null;
  
    // @ManyToOne(
    //   () => CajBankMaestroBancos,
    //   (cajBankMaestroBancos) => cajBankMaestroBancos.cajBankCabConciliacions,
    //   { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
    // )
    // @JoinColumn([
    //   { name: "cod_empresa", referencedColumnName: "codEmpresa" },
    //   { name: "cod_maestro_bancos", referencedColumnName: "codMaestroBancos" },
    // ])
    // cajBankMaestroBancos: CajBankMaestroBancos;
  
    // @OneToMany(
    //   () => CajBankDetConciliacion,
    //   (cajBankDetConciliacion) => cajBankDetConciliacion.cajBankCabConciliacion
    // )
    // cajBankDetConciliacions: CajBankDetConciliacion[];
}