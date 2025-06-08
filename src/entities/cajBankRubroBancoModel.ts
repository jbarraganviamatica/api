import { Column, Entity, OneToMany } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';
// import { CajBankMovimientosBancos } from "./CajBankMovimientosBancos";

@Entity("caj_bank_rubro_banco")
export class CajBankRubroBancoModel {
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
    name: "cod_rubro_banco",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codRubroBanco: number;

  @Column("char", { name: "tipo_rubro_banco", nullable: true, length: 1 })
  tipoRubroBanco: string | null;

  @Column("varchar", { name: "nom_rubro_banco", nullable: true, length: 200 })
  nomRubroBanco: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 8,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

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

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

//   @OneToMany(
//     () => CajBankMovimientosBancos,
//     (cajBankMovimientosBancos) => cajBankMovimientosBancos.cajBankRubroBanco
//   )
//   cajBankMovimientosBancos: CajBankMovimientosBancos[];
}