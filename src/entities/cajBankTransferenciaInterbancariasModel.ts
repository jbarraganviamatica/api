import { Column, Entity, Index } from "typeorm";
import { ColumnNumericTransformerHelper } from '../helpers/transformarTipoDatoModeloHelper';

@Index("XIF1CAJ_BANK_TRANSFERENCIAS_INTERBANCARIAS", ["codEmpresa"], {})
@Index(
  "XPKCAJ_BANK_TRANSFERENCIAS_INTERBANCARIAS",
  ["codEmpresa", "codTransferencia"],
  { unique: true }
)
@Entity("caj_bank_transferencias_interbancarias")
export class CajBankTransferenciasInterbancariasModel {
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
    name: "cod_transferencia",
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTransferencia: number;

  @Column("numeric", {
    name: "cod_banco_deb",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBancoDeb: number | null;

  @Column("varchar", { name: "cuenta_deb", nullable: true, length: 10 })
  cuentaDeb: string | null;

  @Column("numeric", {
    name: "cod_banco_cre",
    nullable: true,
    precision: 10,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codBancoCre: number | null;

  @Column("varchar", { name: "cuenta_cre", nullable: true, length: 10 })
  cuentaCre: string | null;

  @Column("numeric", { name: "monto", nullable: true, precision: 15, scale: 2 })
  monto: number | null;

  @Column("varchar", { name: "descripcion", nullable: true, length: 300 })
  descripcion: string | null;

  @Column("date", { name: "fecha_transferencia", nullable: true })
  fechaTransferencia: string | null;

  @Column("bigint", {
    name: "cod_mov_nd",
    nullable: true,
  })
  codMovNd: string;

  @Column("bigint", {
    name: "cod_mov_nc",
    nullable: true,
  })
  codMovNc: string;

  @Column("varchar", { name: "estado", nullable: true, length: 3 })
  estado: string | null;
}