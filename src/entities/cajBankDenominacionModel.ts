import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";
//import { SegEmpresa } from "./SegEmpresa";
//import { CajBankMonedasCierre } from "./CajBankMonedasCierre";

@Index("caj_bank_denominacion_ibfk_1", ["codEmpresa"], {})
@Entity("caj_bank_denominacion")
export class CajBankDenominacionModel {
  @Column("numeric", {
    primary: true,
    name: "cod_denominacion",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codDenominacion: number;

  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    name: "descripcion",
    nullable: true,
    precision: 4,
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  descripcion: number | null;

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

  /* @ManyToOne(
    () => SegEmpresa,
    (segEmpresa) => segEmpresa.cajBankDenominacions,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  codEmpresa2: SegEmpresa;

  @ManyToOne(
    () => SegEmpresa,
    (segEmpresa) => segEmpresa.cajBankDenominacions2,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  codEmpresa3: SegEmpresa;

  @OneToMany(
    () => CajBankMonedasCierre,
    (cajBankMonedasCierre) => cajBankMonedasCierre.cajBankDenominacion
  )
  cajBankMonedasCierres: CajBankMonedasCierre[]; */
}
