import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("con_notas_balances")
export class ConNotasBalancesModel {
  @Column("numeric", {
    primary: true,
    name: "cod_empresa",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codEmpresa: number;

  @Column("numeric", {
    name: "cod_usuario",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuario: number | null;

  @Column("varchar", { primary: true, name: "nro_cuenta_larga", length: 25 })
  nroCuentaLarga: string;

  @Column("varchar", { name: "nota_balance", nullable: true, length: 400 })
  notaBalance: string | null;

  @Column("varchar", { primary: true, name: "balance", length: 8 })
  balance: string;

  @Column("numeric", { 
        name: "saldo", 
        nullable: true, 
        precision: 16, 
        scale: 2, 
        transformer: new ColumnNumericTransformerHelper()
    })
  saldo: number | null;

  @Column("date", { primary: true, name: "fec_desde_balance" })
  fecDesdeBalance: string;

  @Column("date", { primary: true, name: "fec_hasta_balance" })
  fecHastaBalance: string;

  @Column("datetime", { name: "fec_ingreso", nullable: true })
  fecIngreso: Date | null;

  @Column("datetime", { name: "fec_actualiza", nullable: true })
  fecActualiza: Date | null;

  @Column("numeric", {
    name: "cod_usu_act",
    nullable: true,
    precision: 6,
    scale: 0,
  })
  codUsuAct: number | null;
}