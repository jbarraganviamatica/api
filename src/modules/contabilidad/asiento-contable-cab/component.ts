import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import ConAsientoContableCabRepository from './repository';
import { ConAsientoContableGetAllInterface } from '../../../interfaces/financiero/contabilidad/conAsientoContableCab.interface';
import { ConCabTransaccionModel } from '../../../entities/conCabTransaccionModel';
import { NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';

export default class ConAsientoContableCabComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const conAsientoContableCabRepository = new ConAsientoContableCabRepository();

            let condiciones = this.buildCondicionesGetAll(
            objFiltros,
            objPaginacion,
            true
            );
            const datosListado = await conAsientoContableCabRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await conAsientoContableCabRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: ConAsientoContableGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codTipoMov,
            fecEmisionDesde,
            fecEmisionHasta,
            codCabTransaccion
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE cab_transaccion.cod_empresa = ${ codEmpresa }\n`;

        condiciones += campoBusqueda 
            ? `AND (cab_transaccion.sec_movimiento = '${ campoBusqueda }' OR cab_transaccion.glosa LIKE '%${ campoBusqueda }%')\n`
            : '';
        condiciones += (codTipoMov > 0) ? `AND cab_transaccion.cod_tipo_mov = ${ codTipoMov }\n` : '';
        condiciones += fecEmisionDesde ? `AND cab_transaccion.fec_emision BETWEEN '${ fecEmisionDesde }' AND '${ fecEmisionHasta }'\n` : '';
        condiciones += codCabTransaccion ? `AND cab_transaccion.cod_cab_transaccion = '${ codCabTransaccion }'\n` : ''; 
        condiciones +=  `AND cab_transaccion.est_grabado_completo = 'A'\n`;

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getAllByCodTurnoPtv(
        cnx: CnxInterface,
        codEmpresa: number,
        codTurnoPtv: number
    ) {
        return new ConAsientoContableCabRepository().getAllByCodTurnoPtv(
            cnx.cnxConsulta,
            codEmpresa,
            codTurnoPtv
        );
    }
    
    getByCodCabTransaccion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabTransaccion: string
    ) {
        return new ConAsientoContableCabRepository().getByCodCabTransaccion(
            cnx.cnxConsulta,
            codEmpresa,
            codCabTransaccion
        );
    }

    getTotalMayorizados(
        cnx: CnxInterface,
        codEmpresa: number,
        fecDesde: string,
        fecHasta: string
    ) {
        return new ConAsientoContableCabRepository().getTotalMayorizados(
            cnx.cnxConsulta,
            codEmpresa,
            fecDesde,
            fecHasta
        );
    }

    getTotalAsientos(
        cnx: CnxInterface,
        codEmpresa: number,
        fecDesde: string,
        fecHasta: string
    ) {
        return new ConAsientoContableCabRepository().getTotalAsientos(
            cnx.cnxConsulta,
            codEmpresa,
            fecDesde,
            fecHasta
        );
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error("Method not implemented.");
    }
    
    update(
        cnx: CnxInterface,
        codEmpresa: number, 
        cod: number, 
        payload: any
    ) {
        throw new Error("Method not implemented.");
    }

    async updateGlosa(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabTransaccion: string,
        glosa: string
    ) {
        try {
            const conCabTransaccionModel         = new ConCabTransaccionModel();
            conCabTransaccionModel.glosa         = glosa;
            conCabTransaccionModel.fecActualiza  = new Date();
            conCabTransaccionModel.codUsuarioAct = global.usuarioSistema.codUsuario;
    
            const respActualizar = await new ConAsientoContableCabRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCabTransaccion,
                conCabTransaccionModel
            );
    
            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('asiento contable'));
    
            return codCabTransaccion;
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