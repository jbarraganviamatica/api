import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { ComponentInterface } from "../../../interfaces/configuracion/component.interface";
import { PaginacionInterface } from "../../../interfaces/configuracion/paginacion.interface";
import CajBankTipoTarjetaRepository from './repository';
import { 
    BanTipoTarjetaGetAllInterface, 
    BanTipoTarjetaIngresarInterface
 } from '../../../interfaces/financiero/bancos/banTipoTarjeta.interface';
import { CajBankTipoTarjetaModel } from "../../../entities/cajBankTipoTarjetaModel";
import { NO_INGRESA_REGISTRO, NO_ELIMINA_REGISTRO, NO_ACTUALIZA_REGISTRO } from '../../../globals/seguridad/mensajes';
import { SegEmpresaParametroControllerLib } from "@viamatica/mv3-lib-seg-parametros";
import { SegEmpresaParametroModel } from "../../../entities/segEmpresaParametroModel";

export default class CajBankTipoTarjetaComponent implements ComponentInterface {

    async getAll(
        cnx: CnxInterface, 
        objFiltros: any, 
        objPaginacion: PaginacionInterface
    ) {
        try {
            const cajBankTipoTarjetaRepository = new CajBankTipoTarjetaRepository();

            let condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                true
            );
            const datosListado = await cajBankTipoTarjetaRepository.getAll(cnx.cnxConsulta, condiciones);

            condiciones = this.buildCondicionesGetAll(
                objFiltros,
                objPaginacion,
                false
            );
            const [ datosTotalRegistros ] = await cajBankTipoTarjetaRepository.getAllCount(cnx.cnxConsulta, condiciones);

            return {
                registros     : datosListado,
                totalRegistros: Number(datosTotalRegistros.cantidad)
            };
        } catch (error) {
            throw error;   
        }
    }

    private buildCondicionesGetAll(
        objFiltros: BanTipoTarjetaGetAllInterface,
        objPaginacion: PaginacionInterface,
        esListado: boolean
    ) {
        const {
            codEmpresa,
            busqueda,
            estado
        } = objFiltros;

        const {
            orderBy,
            order,
            limit,
            offset
        } = objPaginacion;

        let condiciones = `WHERE tipo_tarjeta.cod_empresa  = ${ codEmpresa }\n`;
        condiciones += estado ? `AND tipo_tarjeta.estado = '${ estado }' \n`: '';
        condiciones += busqueda 
        ? `AND tipo_tarjeta.nom_tipo_tarjeta LIKE UPPER('%${ busqueda }%') \n`: '';
       
        if(esListado) {
            condiciones += orderBy ? `ORDER BY ${ orderBy } ${ order }\n` : '';
            condiciones += (limit > 0) ? `LIMIT ${ limit } OFFSET ${ offset }` : '';
        }

        return condiciones;
    }

    getByCodTipoTarjeta(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoTarjeta: number
    ) {
        return new CajBankTipoTarjetaRepository().getByCodTipoTarjeta(
            cnx.cnxConsulta,
            codEmpresa,
            codTipoTarjeta
        );
    }

    async insert(
        cnx: CnxInterface,
        payload: BanTipoTarjetaIngresarInterface) {
        try {
            const cajBankTipoTarjetaModel = payload as CajBankTipoTarjetaModel;
            
            const libParametros      = new SegEmpresaParametroControllerLib();
            const { valParametro } = await libParametros.getSecuenciaParametroByCodParametro(
                cnx,
                SegEmpresaParametroModel,
                payload.codEmpresa,
                "cod_tipo_tarjeta"
              );
           
            cajBankTipoTarjetaModel.codTipoTarjeta = valParametro
            cajBankTipoTarjetaModel.fecIngresa = new Date()
            
            cajBankTipoTarjetaModel.codUsuarioIng = global.usuarioSistema.codUsuario;

            const respIngresar = await new CajBankTipoTarjetaRepository().insert(cnx.cnxProceso, cajBankTipoTarjetaModel);

            if (!respIngresar)
                throw new Error(NO_INGRESA_REGISTRO(
                    `tipo tarjeta (${cajBankTipoTarjetaModel.nomTipoTarjeta})`
                ));

            return {
                codTipoTarjeta: respIngresar.codTipoTarjeta
            };
        } catch (error) {
            throw error;
        }
    }

    async update(
        cnx: CnxInterface,
        codEmpresa: number,
        codTipoTarjeta: number,
        payload: BanTipoTarjetaIngresarInterface) {
        try {
            const cajBankTipoTarjetaRepository = new CajBankTipoTarjetaRepository();
            
            const cajBankTipoTarjetaModel = payload  as CajBankTipoTarjetaModel;
            
            const respActualizar = await cajBankTipoTarjetaRepository.update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoTarjeta,
                cajBankTipoTarjetaModel
            );

            if (respActualizar.affected === 0)
                throw new Error(NO_ACTUALIZA_REGISTRO('tipo tarjeta'));

            return {
                codTipoTarjeta
            };
        } catch (error) {
            throw error;
        }
    }

    async delete(cnx: CnxInterface, codEmpresa: number, codTipoTarjeta: number) {
        try {
            const cajBankTipoTarjetaModel = new CajBankTipoTarjetaModel();
            cajBankTipoTarjetaModel.estado = 'I';
            
            const respEliminar = await new CajBankTipoTarjetaRepository().update(
                cnx.cnxProceso,
                codEmpresa,
                codTipoTarjeta,
                cajBankTipoTarjetaModel,
            );

            if (respEliminar.affected === 0)
                throw new Error(NO_ELIMINA_REGISTRO('tipo tarjeta'));

            return {
                codTipoTarjeta
            };
        } catch (error) {
            throw error;
        }
    }
    
    getAllByCodEmpresa(cnx: CnxInterface, codEmpresa: number){
        try {
            const listadoTipoTarjeta = new CajBankTipoTarjetaRepository().getAllByCodEmpresa(cnx.cnxConsulta, codEmpresa);
            return listadoTipoTarjeta
        } catch (error) {
            throw error;
        }
    }

    getAutocomplete(
        cnx: CnxInterface,
        codEmpresa: number, 
        campoBusqueda: string,
    ) {
        return new CajBankTipoTarjetaRepository().getAutocomplete(
            cnx.cnxConsulta,
            codEmpresa,
            campoBusqueda
        );
    }

    getCombo(cnx: CnxInterface, codEmpresa: number) {
        return new CajBankTipoTarjetaRepository().getCombo(cnx.cnxConsulta, codEmpresa);
    }
}