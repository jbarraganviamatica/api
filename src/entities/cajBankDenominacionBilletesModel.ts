import {
  Column,
  Entity
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
//import { CajBankBilletesCierre } from "./CajBankBilletesCierre";

@Entity("caj_bank_denominacion_billetes")
export class CajBankDenominacionBilletesModel {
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
    name: "cod_deno_billetes",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDenoBilletes: number;

  @Column("numeric", {
    name: "descripcion_billetes",
    nullable: true,
    precision: 4,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  descripcionBilletes: number | null;

  @Column("datetime", { name: "fec_ult_sync", nullable: true })
  fecUltSync: Date | null;

  @Column("numeric", {
    name: "id_proceso_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  idProcesoSync: number | null;

  @Column("numeric", {
    name: "estado_sync",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSync: number | null;

  /* @OneToMany(
    () => CajBankBilletesCierre,
    (cajBankBilletesCierre) => cajBankBilletesCierre.cajBankDenominacionBilletes
  )
  cajBankBilletesCierres: CajBankBilletesCierre[]; */

 /*  @ManyToOne(
    () => SegEmpresa,
    (segEmpresa) => segEmpresa.cajBankDenominacionBilletes,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  codEmpresa2: SegEmpresa; */

  /* @ManyToOne(
    () => SegEmpresa,
    (segEmpresa) => segEmpresa.cajBankDenominacionBilletes2,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  codEmpresa3: SegEmpresa; */
}
