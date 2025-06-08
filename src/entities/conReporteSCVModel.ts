import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("con_reportescv")
export class ConReporteSCVModel {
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
    name: "sec_detalle",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  secDetalle: number;

  @Column("date", { primary: true, name: "fec_corte" })
  fecCorte: string;

  @Column("varchar", { name: "nro_cuenta_larga", nullable: true, length: 40 })
  nroCuentaLarga: string | null;

  @Column("numeric", { 
    name: "saldo", 
    nullable: true, 
    precision: 15, 
    scale: 4,
    transformer: new ColumnNumericTransformerHelper() 
  })
  saldo: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;
}
