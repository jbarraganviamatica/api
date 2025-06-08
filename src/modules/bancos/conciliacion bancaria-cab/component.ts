import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import { PaginacionInterface } from '../../../interfaces/configuracion/paginacion.interface';
import { ComponentInterface } from '../../../interfaces/configuracion/component.interface';
import { SegEmpresaParametroControllerLib } from '@viamatica/mv3-lib-seg-parametros';
import { SegEmpresaParametroModel } from '../../../entities/segEmpresaParametroModel';
import { CajBankCabConciliacionModel } from '../../../entities/cajBankCabConciliacionModel';
import { NO_INGRESA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { NO_APERTURA_CONCILIACION } from '../../../globals/bancos/mensajes';
import BanConciliacionCabRepository from './repository';
import { 
    BanConciliacionCabGetAllInterface, 
    BanConciliacionCabProcesoInterface, 
    ChequeGiradoNoCobradoInterface 
} from '../../../interfaces/financiero/bancos/banConciliacionBancariaCab';
import { ConTipoMovimientoEnum } from '../../../enum/conTipoMovimientoEnum';
import { CajBankMovimientosBancosModel } from '../../../entities/cajBankMovimientosBancosModel';
export default class BanConciliacionCabComponent implements ComponentInterface {
    
    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const banConciliacionCabRepository = new BanConciliacionCabRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros, 
                objPaginacion, 
                true
            );

            const datosListado = await banConciliacionCabRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion, 
                false
            );

            const [datoTotalRegistros] = await banConciliacionCabRepository.getAllCount(cnx.cnxConsulta, condiciones);
            
            return {
                registros: datosListado,
                totalRegistros: Number(datoTotalRegistros.cantidad)
            };
        }
        catch (error) {
            throw error;
        }
    }

    buildCondicionesGetAll(
        objFiltros: BanConciliacionCabGetAllInterface,
        objPaginacion: PaginacionInterface, 
        esListado: boolean
    ) {
        const { 
            codEmpresa,
            codMaestroBancos,
            campoBusqueda,
            fechaConciAnt,
            fecCorte,
            estConciliacion
        } = objFiltros;

        const { 
            orderBy, 
            order, 
            limit, 
            offset 
        } = objPaginacion;

        let condiciones = `WHERE cab_conciliacion.cod_empresa = ${codEmpresa}\n`;
        condiciones += campoBusqueda ? `AND cab_conciliacion.cod_cab_conciliacion = '${campoBusqueda}'\n` : '';
        condiciones += (codMaestroBancos != 'null') ? `AND cab_conciliacion.cod_maestro_bancos = '${codMaestroBancos}'\n` : '';
        condiciones += fechaConciAnt ? `AND cab_conciliacion.fecha_conci_ant = '${fechaConciAnt}'\n` : '';
        condiciones += fecCorte ? `AND cab_conciliacion.fec_corte = '${fecCorte}'\n` : '';
        condiciones += estConciliacion ? `AND cab_conciliacion.est_conciliacion = '${estConciliacion}'\n` : '';

        if (esListado) {
            condiciones += orderBy ? `ORDER BY ${orderBy} ${order}\n` : '';
            condiciones += limit > 0 ? `LIMIT ${limit} OFFSET ${offset}` : '';
        }
        return condiciones;
    }

    getByCod(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCabConciliacion: number
    ) {
        return new BanConciliacionCabRepository().getByCod(
            cnx.cnxConsulta, 
            codEmpresa, 
            codCabConciliacion
        );
    }

    getChequesGiradoNoCobrado(
        cnx: CnxInterface, 
        objFiltros: ChequeGiradoNoCobradoInterface
    ){
        try {
            const {
                codEmpresa,
                codBanco,
                nroCuentaBancaria,
                fecMovimiento
            } = objFiltros;
    
            let condiciones = `WHERE movimientos_bancos.cod_empresa = ${codEmpresa}\n`;
            condiciones += codBanco ? `AND movimientos_bancos.cod_banco = ${codBanco}\n`: '';
            condiciones += nroCuentaBancaria ? `AND movimientos_bancos.nro_cuenta_bancaria = '${nroCuentaBancaria}'\n`: '';
            condiciones += fecMovimiento ? `AND movimientos_bancos.fec_movimiento <= '${fecMovimiento}'\n`: '';
            condiciones += `AND movimientos_bancos.cod_tipo_mov = ${ConTipoMovimientoEnum.Cheque}\n`;
            condiciones += `AND movimientos_bancos.est_conciliacion = 'N'\n`;
    
            return new BanConciliacionCabRepository().getChequesGiradoNoCobrado(cnx.cnxConsulta, condiciones);

        } catch (error) {
            throw error;
        }
        
    }

    getFechaCorteAnt(
        cnx: CnxInterface,
        codEmpresa: number,
        codMaestroBancos: number
    ){
        return new BanConciliacionCabRepository().getFechaCorteAnt(cnx.cnxConsulta, codEmpresa, codMaestroBancos);
    }

    getSaldoUltConciliacion(
        cnx: CnxInterface,
        codEmpresa: number,
        codMaestroBancos: number
    ) {
        return new BanConciliacionCabRepository().getSaldoUltConciliacion(cnx.cnxConsulta, codEmpresa, codMaestroBancos);
    }

    getConciliacionPreliminar(cnx: CnxInterface, codEmpresa: number, codCabConciliacion: number) {
        return new BanConciliacionCabRepository().getConciliacionPreliminar(cnx.cnxConsulta, codEmpresa, codCabConciliacion);
    }

    getUltimoRegistro(cnx: CnxInterface, codEmpresa: number) {
        return new BanConciliacionCabRepository().getUltimoRegistro(cnx.cnxConsulta, codEmpresa);
    }

    async insert(cnx: CnxInterface, payload: BanConciliacionCabProcesoInterface) {
        try {
            const { valParametro } = await new SegEmpresaParametroControllerLib().getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                'cod_cab_conciliacion'
            );

            const cajBankCabConciliacionModel               = payload as unknown as CajBankCabConciliacionModel;
            const cajBankMovimientosBancosModel             = payload as unknown as CajBankMovimientosBancosModel;

            cajBankCabConciliacionModel.codCabConciliacion  = valParametro;
            cajBankCabConciliacionModel.estConciliacion     = 'A';
            cajBankCabConciliacionModel.codUsuarioIng       = global.usuarioSistema.codUsuario;
            cajBankCabConciliacionModel.fecIngreso          = new Date();
            cajBankMovimientosBancosModel.estConciliacion   = 'S';

            const [fechaAnterior] = await new BanConciliacionCabRepository().getFechaCorteAnt(cnx.cnxConsulta, payload.codEmpresa, payload.codMaestroBancos);
            cajBankCabConciliacionModel.fechaConciAnt       = String(fechaAnterior.fecCorte);    
                        
            const [saldoUlt] = await new BanConciliacionCabRepository().getSaldoUltConciliacion(cnx.cnxConsulta, payload.codEmpresa, payload.codMaestroBancos);
            
            if(!saldoUlt){
                cajBankCabConciliacionModel.saldoUltConciliacion = 0;
            }else{
                cajBankCabConciliacionModel.saldoUltConciliacion = Number(saldoUlt.saldoUltConciliacion);
            }
            
            cajBankCabConciliacionModel.saldoLibros = cajBankCabConciliacionModel.saldoUltConciliacion;
            cajBankCabConciliacionModel.diferencia = (cajBankCabConciliacionModel.saldoLibros - cajBankCabConciliacionModel.saldoBancos);
            
            const respIngresar = await new BanConciliacionCabRepository().insert(cnx.cnxProceso, cajBankCabConciliacionModel);

            if(!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO('conciliacion ban'));
            
            return respIngresar.codCabConciliacion;

        } catch (error) {
            throw error; 
        }
    }

    async finalizarConciliacion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabConciliacion: number
    ) {
        try {
            const cajBankCabConciliacionModel               = new CajBankCabConciliacionModel();
            cajBankCabConciliacionModel.estConciliacion     = 'C';
            cajBankCabConciliacionModel.codUsuarioAct       = global.usuarioSistema.codUsuario;
            cajBankCabConciliacionModel.fecActualiza        = new Date();

            const respELiminar = await new BanConciliacionCabRepository().finalizarConciliacion(
                cnx.cnxProceso,
                codEmpresa,
                codCabConciliacion,
                cajBankCabConciliacionModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('conciliar banco'));

            return codCabConciliacion;
        } catch (error) {
            throw error;
        }
    }

    async aperturarConciliacion(
        cnx: CnxInterface,
        codEmpresa: number,
        codCabConciliacion: number
    ) {
        try {
            const cajBankCabConciliacionModel               = new CajBankCabConciliacionModel();
            cajBankCabConciliacionModel.estConciliacion     = 'A';
            cajBankCabConciliacionModel.codUsuarioAct       = global.usuarioSistema.codUsuario;
            cajBankCabConciliacionModel.fecActualiza        = new Date();

            const respELiminar = await new BanConciliacionCabRepository().aperturarConciliacion(
                cnx.cnxProceso,
                codEmpresa,
                codCabConciliacion,
                cajBankCabConciliacionModel
            );

            if(respELiminar.affected === 0)
                throw new Error(NO_APERTURA_CONCILIACION);

            return codCabConciliacion;
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface, 
        codEmpresa: number, 
        codCabConciliacion: number, 
        payload: BanConciliacionCabProcesoInterface
    ) {
        try {
            const cajBankCabConciliacionModel               = new CajBankCabConciliacionModel();
            cajBankCabConciliacionModel.fecActualiza        = new Date();
            cajBankCabConciliacionModel.codUsuarioAct       = global.usuarioSistema.codUsuario;

            const respActualizar = await new BanConciliacionCabRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codCabConciliacion,
                cajBankCabConciliacionModel
            );

            if(respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('conciliacion bancaria'))
        } catch (error) {
            throw error;
        }
    }

    delete(cnx: CnxInterface, codEmpresa: number, cod: number) {
        throw new Error('Method not implemented.');
    }
}
