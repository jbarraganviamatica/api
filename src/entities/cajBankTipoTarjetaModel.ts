import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from "typeorm";
//import { CajBankTarjetaModel } from "./cajBankTarjetaModel";
// import { CajBankTarjetaCredito } from "./CajBankTarjetaCredito";
// import { SegEmpresa } from "./SegEmpresa";
import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

@Index("cod_tipo_tarjeta", ["codTipoTarjeta"], {})
@Index("cod_empresa", ["codEmpresa"], {})
@Entity("caj_bank_tipo_tarjeta")
export class CajBankTipoTarjetaModel {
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
    name: "cod_tipo_tarjeta",
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codTipoTarjeta: number;

  @Column("varchar", { name: "nom_tipo_tarjeta", nullable: true, length: 100 })
  nomTipoTarjeta: string | null;

  @Column("numeric", {
    name: "cod_cuenta",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codCuenta: number | null;

  @Column("varchar", { name: "estado", nullable: true, length: 1 })
  estado: string | null;

  @Column("numeric", {
    name: "cod_usuario_ing",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codUsuarioIng: number | null;

  @Column("datetime", { name: "fec_ingresa", nullable: true })
  fecIngresa: Date | null;

  @Column("varchar", {
    name: "estado_registro_sincro",
    nullable: true,
    length: 1,
  })
  estadoRegistroSincro: string | null;

  @Column("numeric", {
    name: "estado_sincronizacion",
    nullable: true,
    precision: 6,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  estadoSincronizacion: number | null;

  @Column("date", { name: "fecha_hora_sincronizacion", nullable: true })
  fechaHoraSincronizacion: string | null;

  @Column("numeric", {
    name: "cod_sincronizacion",
    nullable: true,
    precision: 18,
    scale: 0,
    transformer: new ColumnNumericTransformerHelper()
  })
  codSincronizacion: number | null;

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

  /*@OneToMany(
    () => CajBankTarjetaModel,
    (cajBankTarjeta) => cajBankTarjeta.cajBankTipoTarjeta
  )
  cajBankTarjetas: CajBankTarjetaModel[];*/

  // @OneToMany(
  //   () => CajBankTarjetaCredito,
  //   (cajBankTarjetaCredito) => cajBankTarjetaCredito.cajBankTipoTarjeta
  // )
  // cajBankTarjetaCreditos: CajBankTarjetaCredito[];

  // @ManyToOne(() => SegEmpresa, (segEmpresa) => segEmpresa.cajBankTipoTarjetas, {
  //   onDelete: "RESTRICT",
  //   onUpdate: "RESTRICT",
  // })
  // @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  // codEmpresa2: SegEmpresa;

  // @ManyToOne(
  //   () => SegEmpresa,
  //   (segEmpresa) => segEmpresa.cajBankTipoTarjetas2,
  //   { onDelete: "RESTRICT", onUpdate: "RESTRICT" }
  // )
  // @JoinColumn([{ name: "cod_empresa", referencedColumnName: "codEmpresa" }])
  // codEmpresa3: SegEmpresa;
}
