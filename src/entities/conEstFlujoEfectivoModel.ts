import { Column, Entity } from "typeorm";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Entity("con_est_flujo_efectivo")
export class ConEstFlujoEfectivoModel {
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
    name: "cod_cuenta_fe",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuentaFe: number;

  @Column("numeric", {
    primary: true,
    name: "cod_usuario",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuario: number;

  @Column("varchar", { name: "saldo_act", nullable: true, length: 200 })
  saldoAct: string | null;

  @Column("varchar", { name: "saldo_ant", nullable: true, length: 200 })
  saldoAnt: string | null;

  @Column("varchar", { name: "variacion", nullable: true, length: 200 })
  variacion: string | null;

  @Column("date", { primary: true, name: "fecha_corte" })
  fechaCorte: string;
}