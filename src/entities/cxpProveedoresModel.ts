import {
    Column,
    Entity,
    Index,
  } from "typeorm";
  import { ColumnNumericTransformerHelper } from "../helpers/transformarTipoDatoModeloHelper";

  
  @Index("cod_persona", ["codPersona"], {})
  @Index("R_260", ["codTipoProveedor", "codEmpresa", "codPersona"], {})
  @Index("XIF2VTS_PROVEEDOR", ["codEmpresa", "codTipoProveedor"], {})
  @Index("XPKVTS_PROVEEDOR", ["codEmpresa", "codProveedor"], { unique: true })
  @Entity("cxp_proveedores")
  export class CxpProveedoresModel {
    @Column("numeric", {
      primary: true,
      name: "cod_empresa",
      precision: 6,
      scale: 0,
      default: () => 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codEmpresa: number;
  
    @Column("numeric", {
      primary: true,
      name: "cod_proveedor",
      precision: 6,
      scale: 0,
      default: () => 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codProveedor: number;
  
    @Column("numeric", { 
        name: "cod_tipo_proveedor", 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
      })
    codTipoProveedor: number;
  
    @Column("numeric", {
      name: "cod_persona",
      precision: 6,
      scale: 0,
      default: () => 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codPersona: number;

    @Column("numeric", {
        name: "cod_clase_proveedor",
        precision: 6,
        scale: 0,
        default: () => 0,
        transformer: new ColumnNumericTransformerHelper()
      })
      codClaseProveedor: number;
  
    @Column("numeric", {
      name: "cod_cuenta",
      nullable: true,
      precision: 8,
      scale: 0,
      transformer: new ColumnNumericTransformerHelper()
    })
    codCuenta: number;
  
    @Column("char", {
      name: "forma_pago",
      nullable: true,
      length: 2
    })
    formaPago: number | null;

    @Column("numeric", {
        name: "cod_act_econo_principal",
        nullable: true,
        precision: 8,
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codActEconoPrincipal: number;

    @Column("numeric", {
        name: "cod_usuario_ing",
        nullable: true,
        precision: 8,
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codUsuarioIng: number;

    @Column("datetime", {
        name: "fec_ingreso",
        nullable: true,
        comment: "DATOS DE AUDITORIA fecha ingreso",
    })
    fecIngreso: Date | null;
   
    @Column("numeric", {
        name: "cod_usuario_act",
        nullable: true,
        precision: 8,
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codUsuarioAct: number;

    @Column("datetime", {
        name: "fec_actualiza",
        nullable: true,
      })
    fecActualiza: Date | null;

    @Column("numeric", { 
        name: "saldo",
        nullable: true, 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    saldo: number | null;

    @Column("numeric", { 
        name: "cod_cuenta_anticipo",
        nullable: true, 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codCuentaAnticipo: number | null;

    @Column("char", {
        name: "est_tipo_pago",
        nullable: true,
        length: 1
      })
    estTipoPago: string | null;
    
    @Column("numeric", { 
        name: "cod_forma_pago",
        nullable: true, 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codFormaPago: number | null;

    @Column("varchar", {
        name: "doble_tributacion",
        nullable: true,
        length: 3
      })
    dobleTributacion: string | null;

    @Column("varchar", {
        name: "pago_suj_retencion",
        nullable: true,
        length: 3
      })
    pagoSujRetencion: string | null;
    
    @Column("char", {
        name: "est_proveedor",
        nullable: true,
        length: 1
      })
    estProveedor: string | null;
    
    @Column("char", {
        name: "prov_local_exterior",
        nullable: true,
        length: 1,
        comment: "L:Local; E:Exterior"
      })
    provLocalExterior: string | null;
    
    @Column("numeric", { 
        name: "num_autorizacion",
        nullable: true, 
        precision: 50, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    numAutorizacion: number | null;

    @Column("numeric", { 
        name: "calificacion_seleccion",
        nullable: true, 
        precision: 3, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    calificaionSeleccion: number | null;

    @Column("date", {
        name: "fecha_seleccion",
        nullable: true,
      })
    fechaSeleccion: Date | null;

    @Column("numeric", { 
        name: "calificacion_evaluacion",
        nullable: true, 
        precision: 3, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    calificacionEvaluacion: number | null;

    @Column("date", {
        name: "fecha_evaluacion",
        nullable: true,
      })
    fechaEvaluacion: Date | null;

    @Column("numeric", { 
        name: "calificacion_reevaluacion",
        nullable: true, 
        precision: 3, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    calificacionReevaluacion: number | null;

    @Column("date", {
        name: "fecha_reevaluacion",
        nullable: true,
      })
    fechaRevaluacion: Date | null;

    @Column("numeric", { 
        name: "cod_cuenta_garantia",
        nullable: true, 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codCuentaGarantia: number | null;

    @Column("varchar", {
        name: "est_detallar_deposito",
        nullable: true,
        length: 1
      })
    estDetallarDeposito: string | null;

    @Column("numeric", { 
        name: "cod_banco",
        nullable: true, 
        precision: 6, 
        scale: 0,
        transformer: new ColumnNumericTransformerHelper()
    })
    codBanco: number | null;

    @Column("varchar", {
        name: "tipo_cuenta",
        nullable: true,
        length: 1
      })
    tipoCuenta: string | null;

    @Column("varchar", {
        name: "nro_cuenta",
        nullable: true,
        length: 18
      })
    nroCuenta: string | null;

    @Column("varchar", {
        name: "titular_cuenta",
        nullable: true,
        length: 25
      })
    titularCuenta: string | null;

    @Column("varchar", {
        name: "est_aplicar_ret_transporte",
        nullable: true,
        length: 1,
        comment: "1 = se aplica retencion de parametro codigo_retencion_transportistas"
      })
    estAplicarRetTransporte: string | null;

    @Column("varchar", {
        name: "tipo_identificacion_titular",
        nullable: true,
        length: 2,
      })
    tipoIdentificacionTitular: string | null;

    @Column("varchar", {
        name: "numero_identificacion_titular",
        nullable: true,
        length: 13,
      })
    numeroIdentificacionTitular: string | null;
    
  }
  