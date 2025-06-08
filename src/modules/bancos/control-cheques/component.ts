import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
import { BanControlChequeEstadoEnum } from '../../../enum/banControlChequeEnum';
import { NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import BanControlChequeRepository from './repository';
import { 
    BanControlChequeClavesInterface, 
    BanControlChequeGetAllInterface, 
    BanControlChequeProcesoInterface 
} from '../../../interfaces/financiero/bancos/banControlCheque.interface';

export default class BanControlChequeComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banControlChequeRepository = new BanControlChequeRepository();

            let condiciones  = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                true
            );

            const datosListado = await banControlChequeRepository.getAll(cnx.cnxConsulta, condiciones);
            
            condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion,
                false
            );
            const [ datoTotalRegistros ] = await banControlChequeRepository.getAllCount(cnx.cnxConsulta, condiciones);
                    
            return {
                registros     : datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            }
        } catch (error) {
            throw error;
        }
    }

    private buildCondicionesGetAll(
        objFiltros: BanControlChequeGetAllInterface, 
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            campoBusqueda,
            codBanco,
            estCheque,
            fechaDesde,
            fechaHasta
        } = objFiltros;

        const { 
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE movimiento_bancos.cod_empresa = ${codEmpresa}\n`;
        
        condiciones += campoBusqueda
            ? `AND (movimiento_bancos.cod_mov_bancos = '${campoBusqueda}' 
                OR movimiento_bancos.nro_actual = '${ campoBusqueda }')\n` 
            : '';
        condiciones += (codBanco != 'null') ? `AND movimiento_bancos.cod_banco = ${codBanco}\n` : '';
        condiciones += estCheque ? `AND movimiento_bancos.est_cheque = '${estCheque}'\n` : '';
        condiciones += fechaDesde ? `AND DATE(movimiento_bancos.fec_ingreso) BETWEEN '${fechaDesde}' AND '${fechaHasta}'` : '';

        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += limit > 0 ? `LIMIT ${ limit} OFFSET ${ offset }` : '';
        }
        
        return condiciones;
    }

    insert(cnx: CnxInterface, payload: any) {
        throw new Error('Method not implemented.');
    }

    update(cnx: CnxInterface, codEmpresa: number, cod: number, payload: any) {
        throw new Error('Method not implemented.');
    }

    async updateEstado(
        cnx: CnxInterface,
        objCondiciones: BanControlChequeClavesInterface,
        estCheque: BanControlChequeEstadoEnum,
        payload: BanControlChequeProcesoInterface
    ) {
        try {

            const { codEmpresa, codMovBancos } = objCondiciones;

            const cajBankMovimientosBancosModel                 = payload as unknown as CajBankMovimientosBancosModel;
            cajBankMovimientosBancosModel.estCheque             = estCheque;
            cajBankMovimientosBancosModel.codUsuarioAct         = global.usuarioSistema.codUsuario;
            cajBankMovimientosBancosModel.fecActualiza          = new Date();

            const respActualizar = await new BanControlChequeRepository().updateEstado(
                cnx.cnxProceso,
                codEmpresa,
                codMovBancos,
                cajBankMovimientosBancosModel
            );

            if(respActualizar.affected === 0)
            throw new Error(NO_ACTUALIZA_REGISTRO('estado de cheque'));

            return codMovBancos;
        } catch (error) {
            throw error;
        }
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
    
}