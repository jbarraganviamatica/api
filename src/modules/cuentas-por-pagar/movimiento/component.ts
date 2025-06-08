import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import { 
    CxpMovimientoProcesoInterface, 
    CxpMovimientoDocProveedorInsertInterface, 
    CxpMovimientoDocProveedorUpdateInterface, 
    CxpMovimientoNotaCreditoInterface,
    CxpMovimientoAutocompleteInterface,
    CxpMovimientoLiqTarjCreditoInterface,
    CxpMovimientoAnulacionDocAnularInterface,
    CxpMovimientoGetByCodProveedorAndDocInterface
} from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { CxpMovimientosModel } from '../../../entities/cxpMovimientosModel';
import CxpMovimientoRepository from './repository';
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CxpMovimientoDocProveedorAnularInterface } from '../../../interfaces/financiero/cuentas-por-pagar/cxpMovimiento.interface';
import { COD_TIPO_PERSONA_PROVEEDOR, SRI_COD_TIPO_COMPROBANTE_N_C } from "../../../globals/configuracion/environment";

export default class CxpMovimientoComponent implements ComponentInterface {
    
    getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        throw new Error("Method not implemented.");
    }

    getByCodMovimiento(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number
    ) {
        return new CxpMovimientoRepository().getByCodMovimiento(
            cnx.cnxConsulta,
            codEmpresa,
            codMovimiento
        );
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number,
        campoBusqueda: string,
    ) {
        return new CxpMovimientoRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getAutocompleteNotaCredito(
        cnx: CnxInterface,
        filtros: CxpMovimientoAutocompleteInterface
    ) {
        const condiciones  = this.buildCondicionesGetAutocompleteNotaCredito(filtros)

        return new CxpMovimientoRepository().getAutocompleteNotaCredito(
            cnx.cnxConsulta,
            condiciones
        );
    }

    private buildCondicionesGetAutocompleteNotaCredito(
        objFiltros: CxpMovimientoAutocompleteInterface,
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codBeneficiario,
            tipoBeneficiario
        } = objFiltros;

        let condiciones = `WHERE cxp_movimientos.cod_empresa = ${codEmpresa} \n`
        condiciones += `AND cxp_movimientos.cod_tipo_comprobante = ${SRI_COD_TIPO_COMPROBANTE_N_C} \n `
        condiciones += `AND cxp_movimientos.est_documento != 'I' \n `
        condiciones += `AND cuota_mov.saldo  > 0 \n `

        condiciones += Number(tipoBeneficiario) === COD_TIPO_PERSONA_PROVEEDOR  ? `AND cxp_movimientos.cod_proveedor = ${codBeneficiario} \n`
            : `AND cxp_movimientos.cod_beneficiario = ${codBeneficiario} \n`
        
        condiciones += campoBusqueda
        ? `AND (cxp_movimientos.concepto LIKE '%${campoBusqueda}%' 
            OR cxp_movimientos.cod_movimiento LIKE '%${ campoBusqueda }%')\n` 
        : '';
        
        return condiciones;
    }

    getMovByCodProveedorAndDoc(
        cnx: CnxInterface, 
        condiciones: CxpMovimientoGetByCodProveedorAndDocInterface
    ) {
        return new CxpMovimientoRepository().getMovByCodProveedorAndDoc(cnx.cnxConsulta, condiciones);
    }
    
    async insert(cnx: CnxInterface, payload: CxpMovimientoProcesoInterface | CxpMovimientoLiqTarjCreditoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_movimiento'
            );

            const { fecDocumento, fecVencimiento } = payload;

            const cxpMovimientosModel          = payload as CxpMovimientosModel;
            cxpMovimientosModel.codMovimiento  = valParametro;
            cxpMovimientosModel.fecDocumento   = new Date(`${ fecDocumento } 00:00:00`);
            cxpMovimientosModel.fecVencimiento = new Date(`${ fecVencimiento } 00:00:00`);
            cxpMovimientosModel.estDocumento   = 'A';
            cxpMovimientosModel.codUsuarioIng  = global.usuarioSistema.codUsuario;
            cxpMovimientosModel.fecIngreso     = new Date();

            const respIngresar = await new CxpMovimientoRepository().insert(cnx.cnxProceso, cxpMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('movimiento'));
            
            return cxpMovimientosModel.codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async insertDocProveedor(cnx: CnxInterface, payload: CxpMovimientoDocProveedorInsertInterface) {
        try {
            const {
                codEmpresa,
                fecDocumento,
                fecIngreso,
                fecVencimiento
            } = payload;

            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                codEmpresa,
                'cod_movimiento'
            );

            const cxpMovimientosModel          = payload as CxpMovimientosModel;
            cxpMovimientosModel.codMovimiento  = valParametro;
            cxpMovimientosModel.fecDocumento   = new Date(`${ fecDocumento } 00:00:00`);
            cxpMovimientosModel.fecIngreso     = new Date(`${ fecIngreso } 00:00:00`);
            cxpMovimientosModel.fecVencimiento = new Date(`${ fecVencimiento } 00:00:00`);
            cxpMovimientosModel.estDocumento   = 'A';
            cxpMovimientosModel.codUsuarioIng  = global.usuarioSistema.codUsuario;

            const respIngresar = await new CxpMovimientoRepository().insert(cnx.cnxProceso, cxpMovimientosModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('movimiento'));
                
            return cxpMovimientosModel.codMovimiento;
        } catch (error) {
            throw error;
        }
    }
    
    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: number, 
        payload: CxpMovimientoProcesoInterface
    ) {
        try {
            const cxpMovimientosModel         = payload as CxpMovimientosModel;
            cxpMovimientosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpMovimientosModel.fecActualiza  = new Date();

            const respActualizar = await new CxpMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('movimiento'));
            
            return codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateDocProveedor(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codMovimiento: number, 
        payload: CxpMovimientoDocProveedorUpdateInterface | CxpMovimientoDocProveedorAnularInterface 
        | CxpMovimientoAnulacionDocAnularInterface
    ) {
        try {
            const cxpMovimientosModel         = payload as CxpMovimientosModel;
            cxpMovimientosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpMovimientosModel.fecActualiza  = new Date();

            const respActualizar = await new CxpMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('movimiento'));
            
            return codMovimiento;
        } catch (error) {
            throw error;
        }
    }

    async updateNotaCredito(
        cnx: CnxInterface,
        codEmpresa: number,
        codMovimiento: number, 
        payload: CxpMovimientoNotaCreditoInterface
    ) {
        try {
            const cxpMovimientosModel         = payload as CxpMovimientosModel;
            cxpMovimientosModel.codUsuarioAct = global.usuarioSistema.codUsuario;
            cxpMovimientosModel.fecActualiza  = new Date();

            const respActualizar = await new CxpMovimientoRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codMovimiento,
                cxpMovimientosModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO(
                    `movimientos (cod movimiento: ${ codMovimiento })`
                ));
                
            return codMovimiento;
        } catch (error) {
            throw error;
        }
    }
    
    delete(
        cnx: CnxInterface, 
        codEmpresa: number, 
        cod: number
    ) {
        throw new Error("Method not implemented.");
    }
    
}