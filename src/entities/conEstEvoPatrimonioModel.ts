import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("con_est_evo_patrimonio")
export class ConEstEvoPatrimonioModel {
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
    name: "cod_cuenta_evo",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaEvo: number;

  @Column("numeric", {
    primary: true,
    name: "cod_usuario",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuario: number;

  @Column("numeric", { 
    name: "saldo",
    nullable: true, 
    precision: 16, 
    scale: 2,
    transformer: new ColumnNumericTransformerHelper()
  })
  saldo: number | null;

  @Column("date", { primary: true, name: "fecha_corte" })
  fechaCorte: string;
}