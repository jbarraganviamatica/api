import {
  Column,
  Entity,
} from "typeorm";

import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Entity("cxp_prov_dividendo_utilidad_cab")
export class CxpProvDividendoUtilidadCabModel {
  @Column("decimal", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper(),
  })
  codEmpresa: number;

  @Column("char", {
    primary: true,
    name: "anio",
    length: 4
  })
  anio: string;

  @Column("char", {
    name: "estado",
    length: 3
  })
  estado: string;

  @Column("date", { name: "fec_emision", nullable: true })
  fecEmision: Date | null;

  @Column("varchar", {
    name: "capital_social",
    length: 18
  })
  capitalSocial: string;

  @Column("bigint", {
    name: "utilidad_distribuir",
    nullable: true
  })
  utilidadDistribuir: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("numeric", {
    name: "cod_usuario_act",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioAct: number | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;
}
