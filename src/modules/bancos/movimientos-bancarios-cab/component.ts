import { SecuenciaLargaControllerLib, SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SecuenciaLargaGetInterface } from '@viamatica/mv3-lib-seg-parametros/build/src/interfaces/seguridad/secuenciaLarga.interface';
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
import { SegSucursalParametroModel } from '../../../entities/segSucursalParametroModel';
import { NO_ACTUALIZA_REGISTRO, NO_INGRESA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import BanMovBancarioCabRepository from './repository';
import { 
    BanMovBancariaProcesoInterface, 
    BanMovBancariasGetAllAvanzadaInterface, 
    BanMovBancariaActualizaInterface,
    BanMovBancariosEstadoCuentaInterface,
    BanMovBancarioCabCondicionesInterface,
    BanMovBancariasGetAllDepAsiganrInterface,
    BanMovBancarioCabProcesoAnticipoInterface
} from '../../../interfaces/financiero/bancos/banMovBancariosCab.interface';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { 
    COD_TIPO_MOV_CHEQUE, 
    COD_TIPO_MOV_DEP_BANCARIOS, 
    COD_TIPO_MOV_DEP_CHEQUES, 
    COD_TIPO_MOV_DEP_EFECTIVO, 
    COD_TIPO_MOV_NOT_CREDITO_BCO, 
    COD_TIPO_MOV_NOT_DEBITO_BCO 
} from "../../../globals/configuracion/environment";

export default class BanMovBancarioCabComponent implements ComponentInterface {
    
    getAll(cnx: CnxInterface, objFiltros: any, objPaginacion: PaginacionInterface) {
        throw new Error('Method not implemented.');
    }
    
    async getAllAvanzada(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banMovBancarioCabRepository = new BanMovBancarioCabRepository();

            let condiciones  = this.buildCondicionesGetAllAvanzada(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await banMovBancarioCabRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAllAvanzada(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await banMovBancarioCabRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllAvanzada(
        objFiltros: BanMovBancariasGetAllAvanzadaInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codMovBancos,
            tipMovimiento,
            codTipoMov,
            codMaestroBancos,
            fechaDesde,
            fechaHasta,
            codPersona,
            estMovimiento,
            nroActual,
            numDocumento,
            descripcionMovimiento,
            codCabTransaccion,
            codCentroCosto
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE movimientos_bancos.cod_empresa = ${ codEmpresa }\n`;

        condiciones += codMovBancos ? `AND movimientos_bancos.cod_mov_bancos = '${ codMovBancos }'\n` : '';
        condiciones += tipMovimiento ? `AND tipo_movimiento.tip_movimiento = '${ tipMovimiento }'\n` : '';
        condiciones += (codTipoMov != 'null') ? `AND tipo_movimiento.cod_tipo_mov = ${ codTipoMov }\n` : '';
        condiciones += (codMaestroBancos != 'null') ? `AND maestro_bancos.cod_maestro_bancos = ${ codMaestroBancos }\n` : '';
        condiciones += fechaDesde ? `AND DATE(movimientos_bancos.fec_movimiento) BETWEEN '${fechaDesde}' AND '${fechaHasta}'\n` : '';
        condiciones += (codPersona != 'null') ? `AND movimientos_bancos.cod_persona = ${ codPersona }\n` : '';
        condiciones += estMovimiento ? `AND movimientos_bancos.est_movimiento = '${ estMovimiento }'\n` : '';
        condiciones += (nroActual != 'null') ? `AND movimientos_bancos.nro_actual = ${ nroActual }\n` : '';
        condiciones += numDocumento
            ? `AND (movimientos_bancos.num_papeleta_deposito = '${ numDocumento }' OR movimientos_bancos.num_nota = '${ numDocumento }')\n`
            : '';
        condiciones += descripcionMovimiento ? `AND UPPER(movimientos_bancos.descripcion_movimiento) LIKE UPPER('%${ descripcionMovimiento }%')\n` : '';
        condiciones += codCabTransaccion ? `AND movimientos_bancos.cod_cab_transaccion = '${ codCabTransaccion }'\n` : '';
        condiciones += (codCentroCosto != 'null') ? `AND det_movimientos_bancos.cod_centro_costo = ${ codCentroCosto }\n` : '';
        
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    async getAllDepositosPorAsignar(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banMovBancarioCabRepository = new BanMovBancarioCabRepository();

            let condiciones  = this.buildCondicionesGetAllDepAsignar(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await banMovBancarioCabRepository.getAllDepositosPorAsignar(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAllDepAsignar(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await banMovBancarioCabRepository.getAllDepositosPorAsignarCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAllDepAsignar(
        objFiltros: BanMovBancariasGetAllDepAsiganrInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codTipoMov,
            fecDesde,
            fecHasta,
            campoBusqueda,
            codBanco,
            tipoBusqueda
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE mov_bancos.cod_empresa = ${ codEmpresa }\n`;
        condiciones += `AND mov_bancos.est_cheque <> 'AN'\n`;
        condiciones += `AND ((mov_bancos.cod_beneficiario = 0 OR 
        	ISNULL(mov_bancos.cod_beneficiario) )  AND 
        	(mov_bancos.nom_beneficiario = '' OR isnull(mov_bancos.nom_beneficiario)))\n`;
        condiciones += `AND mov_bancos.cod_tipo_mov in(25,33,34) \n`; 
        condiciones += `AND  (ISNULL(mov_bancos.cod_cab_transaccion) 
            OR (mov_bancos.cod_cab_transaccion = 0) 
            OR (con_cab_transaccion.cod_modulo <> '7')) \n`; 
        condiciones  += (codTipoMov != 'null') ? `AND mov_bancos.cod_tipo_mov = ${codTipoMov} \n` : ''; 
        condiciones  += (codBanco != 'null') ? `AND mov_bancos.cod_maestro_bancos = ${codBanco} \n` : '';
        condiciones  += campoBusqueda ? `AND (mov_bancos.cod_mov_bancos  like '%${campoBusqueda}%' OR 
                mov_bancos.cod_rubro_banco  like '%${campoBusqueda}%' OR
                mov_bancos.descripcion_movimiento  like '%${campoBusqueda}%' OR
                mov_bancos.nro_cuenta_bancaria like '%${campoBusqueda}%' OR
                mov_bancos.num_comprobante_egreso like '%${campoBusqueda}%')\n` : '';

        if(tipoBusqueda == 'F'){
            condiciones  += (fecDesde && fecHasta) ? `AND  DATE(mov_bancos.fecha_asignacion) BETWEEN '${fecDesde}' AND '${fecHasta}'\n` : '';
        }
        else{
            condiciones  += (fecDesde && fecHasta) ? `AND DATE(mov_bancos.fec_movimiento) BETWEEN '${fecDesde}' AND '${fecHasta}'\n` : '';
            condiciones += `AND (CONVERT(mov_bancos.fecha_asignacion, CHAR) = '' OR ISNULL(mov_bancos.fecha_asignacion))  \n`;
        }

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    getAllChequesByCods(
        cnx: CnxInterface,
        codEmpresa: number,
        nroActual: number,
        nroCuentaBancaria: number
    ) {
        return new BanMovBancarioCabRepository().getAllChequesByCods(
            cnx.cnxConsulta,
            codEmpresa,
            nroActual,
            nroCuentaBancaria
        );
    }

    getByCodMovBancario(
        cnx: CnxInterface,
        codEmpresa: number,        
        codMovBancos: string
    ) {
        return new BanMovBancarioCabRepository().getByCodMovBancario(
            cnx.cnxConsulta,
            codEmpresa,
            codMovBancos
        );
    }

    getByCodCabTransaccion(
        cnx: CnxInterface,
        codEmpresa: number,        
        codCabTransaccion: string
    ) {
        return new BanMovBancarioCabRepository().getByCodCabTransaccion(
            cnx.cnxConsulta,
            codEmpresa,
            codCabTransaccion
        );
    }

    getByCodAnticipo(
        cnx: CnxInterface,
        codEmpresa: number,        
        codAnticipo: number
    ) {
        return new BanMovBancarioCabRepository().getByCodAnticipo(
            cnx.cnxConsulta,
            codEmpresa,
            codAnticipo
        );
    }

    async getAllEstadoCuenta(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banMovBancarioCabRepository = new BanMovBancarioCabRepository();

            let condiciones = this.buildCondicionesGetAllEstadoCuenta(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await banMovBancarioCabRepository.getAllEstadoCuenta(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAllEstadoCuenta(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await banMovBancarioCabRepository.getAllEstadoCuentaCount(cnx.cnxConsulta, condiciones);

            const datosFinales = [];
            const {
                codEmpresa,
                codBanco,
                nroCuenta,
                fecDesde,
            } = objFiltros;

            const objCond:BanMovBancarioCabCondicionesInterface = {
                codEmpresa,
                codBanco,
                nroCuenta,
                fecha: fecDesde,
                tipoMov: `${COD_TIPO_MOV_NOT_CREDITO_BCO},${COD_TIPO_MOV_DEP_BANCARIOS},${COD_TIPO_MOV_DEP_CHEQUES},${COD_TIPO_MOV_DEP_EFECTIVO}`
            };

            const  [dtsCredito ] = await banMovBancarioCabRepository.getSaldoAnterior(
                cnx.cnxConsulta,
                objCond
            );
            objCond.tipoMov = `${COD_TIPO_MOV_NOT_DEBITO_BCO},${COD_TIPO_MOV_CHEQUE}`;

            const  [dtsDebito ] = await banMovBancarioCabRepository.getSaldoAnterior(
                cnx.cnxConsulta,
                objCond
            );
            let saldo = Math.abs(dtsCredito.saldoAnterior) - Math.abs(dtsDebito.saldoAnterior);

            for(const data of datosListado){
                let debito = 0;
                let credito = 0;

                if(data.codTipoMov == COD_TIPO_MOV_NOT_CREDITO_BCO || data.codTipoMov == COD_TIPO_MOV_DEP_BANCARIOS || data.codTipoMov == COD_TIPO_MOV_DEP_CHEQUES || data.codTipoMov == COD_TIPO_MOV_DEP_EFECTIVO)
                    debito = data.valor;
                else
                    credito = data.valor;

                const saldoActual = saldo + ( Math.abs(debito)-Math.abs(credito));

                datosFinales.push(
                    {
                        ...data,
                        saldo: saldoActual.toFixed(2)
                    }
                );
                saldo = saldoActual;
            }

            return {
                registros     : datosFinales,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAllEstadoCuenta(
        objFiltros: BanMovBancariosEstadoCuentaInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            codBanco,
            nroCuenta,
            fecDesde,
            fecHasta,
            codTipoMov,
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE mov_bancos.cod_empresa = ${ codEmpresa }\n`;
        condiciones += codBanco != 'null' ? `AND mov_bancos.cod_banco = ${ codBanco }\n` : '';
        condiciones += nroCuenta ? `AND mov_bancos.nro_cuenta_bancaria = '${ nroCuenta }'\n` : '';
        condiciones += codTipoMov != 'null' ? `AND  mov_bancos.cod_tipo_mov = ${ codTipoMov }\n` : '';
        condiciones += (fecDesde && fecHasta) ? `AND DATE(mov_bancos.fec_movimiento) between '${fecDesde}' AND '${fecHasta}'\n` : '';
        condiciones += `AND mov_bancos.est_movimiento <> 'I' \n`;
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    async insert(
        cnx: CnxInterface, 
        payload: BanMovBancariaProcesoInterface,
        numInvocAntSecuencia: number = 0
        ) {
        try {

            const { codEmpresa, codSucursal } = payload;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                 : 'cod_mov_bancos',
                SegSucursalParametroModelMS : SegSucursalParametroModel
            };

            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(cnx, objCondSecuenciaLarga, numInvocAntSecuencia);
            
            let { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_maestro_bancos'
            );

            const cajBankMovimientosBancosModel         = payload as unknown as CajBankMovimientosBancosModel;
            cajBankMovimientosBancosModel.codMovBancos  = secuenciaLarga;
            cajBankMovimientosBancosModel.nroActual     = valParametro;
            cajBankMovimientosBancosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecIngreso    = new Date();

            const respIngresar = await new BanMovBancarioCabRepository().insert(cnx.cnxProceso, cajBankMovimientosBancosModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('transaccion bancaria'));

            return secuenciaLarga;
            
        } catch (error) {
            throw error; 
        }
    }

    async insertCargaExcel(cnx: CnxInterface, payload: BanMovBancariaProcesoInterface) {
        try {

            const cajBankMovimientosBancosModel         = payload as unknown as CajBankMovimientosBancosModel;
            cajBankMovimientosBancosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecIngreso    = new Date();

            const respIngresar = await new BanMovBancarioCabRepository().insert(cnx.cnxProceso, cajBankMovimientosBancosModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('transaccion bancaria'));

            return cajBankMovimientosBancosModel.codMovBancos;
        } catch (error) {
            throw error; 
        }
    }

    async insertPagoProveedor(
        cnx: CnxInterface, 
        payload: BanMovBancariaProcesoInterface,
        numInvocAntSecuencia: number = 0
    ) {
        try {
            const { codEmpresa, codSucursal } = payload;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                 : 'cod_mov_bancos',
                SegSucursalParametroModelMS : SegSucursalParametroModel
            };

            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(cnx, objCondSecuenciaLarga, numInvocAntSecuencia);
            
            const cajBankMovimientosBancosModel         = payload as unknown as CajBankMovimientosBancosModel;
            cajBankMovimientosBancosModel.codMovBancos  = secuenciaLarga;
            cajBankMovimientosBancosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecIngreso    = new Date();

            const respIngresar = await new BanMovBancarioCabRepository().insert(cnx.cnxProceso, cajBankMovimientosBancosModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cab mov bancario'));

            return secuenciaLarga;  
        } catch (error) {
            throw error; 
        }
    }

    async insertTransaccion(
        cnx: CnxInterface,
        payload: BanMovBancarioCabProcesoAnticipoInterface,
        numInvocAntSecuencia: number
    ) {
        try {
            const { codEmpresa, codSucursal } = payload;

            const objCondSecuenciaLarga: SecuenciaLargaGetInterface = {
                codEmpresa,
                codSucursal,
                codParamSec                : 'cod_mov_bancos',
                SegSucursalParametroModelMS: SegSucursalParametroModel
            };

            const { secuenciaLarga } = await new SecuenciaLargaControllerLib().getSecuenciaLarga(
                cnx, 
                objCondSecuenciaLarga,
                numInvocAntSecuencia
            );

            const cajBankMovimientosBancosModel         = payload as CajBankMovimientosBancosModel;
            cajBankMovimientosBancosModel.codMovBancos  = secuenciaLarga;
            cajBankMovimientosBancosModel.codUsuarioIng = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecIngreso    = new Date();
            
            const respIngresar = await new BanMovBancarioCabRepository().insert(cnx.cnxProceso, cajBankMovimientosBancosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('cab mov bancario'));
            
            return secuenciaLarga;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovBancos: string,
        payload: BanMovBancariaActualizaInterface
        ) {
            try {

                const cajBankMovimientosBancosModel  = payload as CajBankMovimientosBancosModel;
    
                const respIngresar = await new BanMovBancarioCabRepository().update(
                    cnx.cnxProceso, 
                    codEmpresa,
                    codMovBancos,
                    cajBankMovimientosBancosModel
                );
    
                if(!respIngresar)
                    throw new Error(NO_INGRESA_REGISTRO('transaccion bancaria'));
    
                return codMovBancos;
                
            } catch (error) {
                throw error; 
            }
    }

    async delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovBancos: string 
    ) {
        try {
            const cajBankMovimientosBancosModel = new CajBankMovimientosBancosModel();
            cajBankMovimientosBancosModel.estMovimiento = 'I';
            cajBankMovimientosBancosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecActualiza = new Date();

            const respActualizar = await new BanMovBancarioCabRepository().delete(
                cnx.cnxProceso,
                codEmpresa,
                codMovBancos,
                cajBankMovimientosBancosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('cab. movimiento ban.'));

            return codMovBancos;
        } catch (error) {
            throw error;
        }
    }    
}