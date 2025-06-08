import { ControllerInterface } from '../../../interfaces/configuracion/controller.interface';
import { Request } from 'express';
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import CumMatrizClienteComponent from './component';
import { NO_EXISTE_REGISTRO } from '../../../globals/seguridad/mensajes';
import { getPaginacionYFiltrosHelper } from '../../../helpers/paginacionHelper';
import { EntityManager } from 'typeorm';
import { 
    CumMatrizClienteGetAllInterface, 
    CumMatrizClienteInsertInterface, 
    CumMatrizClienteUpdateInterface, 
    ArrObjElimDetalleMatrizInterface, 
    ArrObjControlMatrizInterface,
    ActividadEconomicaClavesInterfae
} from '../../../interfaces/financiero/cumplimiento/cumMatrizCliente.interface';
import { COD_REPORTE_MATRIZ_CLIENTE, COD_TIPO_PERSONA_CLIENTE, URL_MS_ARCHIVO } from '../../../globals/configuracion/environment';
import { RelacionPersonaProcesoInterface } from '../../../interfaces/seguridad/relacionPersona.interface';
import SeguridadHelper from '../../../helpers/seguridadHelper';
import { 
    URL_GENERAR_PDF,
    URL_GUARDAR_PDF,
    URL_PERSONA,
    URL_PERSONA_BY_TIPO_PERSONA_AND_NUM_IDENTIF, 
    URL_PERSONA_DIRECCION, 
    URL_PERSONA_FIDUNEGOCIO, 
    URL_RELACION_PERSONA 
} from '../../../globals/seguridad/urlEndpoints';
import { PersonaGetByCodTipoPersonaAndNumIdentifInterface } from '../../../interfaces/seguridad/persona.interface';
import VentasHelper from '../../../helpers/ventasHelper';
import { URL_CLIENTE, URL_FICHA_BASICA_CLIENTE_FIDUNEGOCIO } from '../../../globals/ventas/urlEndpoints';
import { CumMatrizClienteModel } from '../../../entities/cumMatrizClienteModel';
import { 
    CumMatrizDetalleProcesoInterface, 
    CumMatrizDetalleUpdateCondInterface 
} from '../../../interfaces/financiero/cumplimiento/cumMatrizDetalle.interface';
import CumMatrizDetalleComponent from '../matriz-detalle/component';
import CumMatrizHistoricoComponent from '../matriz-historico/component';
import { CumMatrizHistoricoProcesoInterface } from '../../../interfaces/financiero/cumplimiento/cumMatrizHistorico.interface';
import { CumMatrizDetalleModel } from '../../../entities/cumMatrizDetalleModel';
import CumMatrizControlesComponent from '../matriz-controles/component';
import ArchivoHelper from '../../../helpers/archivoHelper';
import { URL_ARCHIVO_BASE64 } from '../../../globals/archivo/urlEndpoints';
import { PersonaDireccionHardDeleteInterface, PersonaDireccionInsertInterface, PersonaDireccionProcesoInterface } from '../../../interfaces/seguridad/personaDireccion.interface';
import FidConsBeneActividadEconomicaComponent from '../../fiduciaria/bene-actividad-economica/component';
import { FidConsBeneAtividadEconomicaGetByCodsInterface, FidConsBeneAtividadEconomicaProcesoInterface } from '../../../interfaces/financiero/fiduciaria/fidConsBeneActividadEconomica.interface';
import { FidConsBeneDatosEconomicosGetByCodsInterface, FidConsBeneDatosEconomicosProcesoInterface } from '../../../interfaces/financiero/fiduciaria/fidConsBeneDatosEconomicos.interface';
import FidConsBeneDatosEconomicosComponent from '../../fiduciaria/bene-datos-economicos/component';
import CumActividadComponent from '../actividad/component';
import CumCatalogoComponent from '../catalogo/component';
import CumSeccionCatalogoComponent from '../seccion-catalogo/component';
import CumMatrizClienteInfEconomicaComponent from '../matriz-cliente-inf-economica/component';
import axios from 'axios';

export default class CumMatrizClienteController implements ControllerInterface {
    
    /**
     * @description Lista Matriz Cliente por filtros
     * @param req 
     * @returns array
    */
    getAll(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const payload           = req.query as unknown as CumMatrizClienteGetAllInterface;

            const { filtros, paginacion } = getPaginacionYFiltrosHelper(payload);

            return new CumMatrizClienteComponent().getAll(
                cnx,
                filtros,
                paginacion
            );
        } catch (error) {
            throw error;
        }
    }

    /**
     * @description Listar Matriz cliente por cod matriz 
     * @param req 
     * @returns object
     */
    async getByCodMatriz(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codMatriz        = Number(req.params.codMatriz);

            const [ datos ] = await new CumMatrizClienteComponent().getByCodMatriz(
                cnx,
                codMatriz
            );

            if (!datos)
                throw new Error(NO_EXISTE_REGISTRO('matriz cliente'));
                
            return datos;

        } catch (error) {
            throw error;
        }
    }


    /**
     * @description Ingreso Matriz cliente
     * ingresa cum matriz cliente
     * ingresa cum matriz detalle
     * ingresa cum matriz controles
     * (opcional) ingresa relacion persona
     * (opcional) ingresa vts persona cliente
     * (opcional) actualiza persona 
     * @param req 
     * @returns codMatriz
     */
    insert(req: Request) {
        const cnx: CnxInterface = req.conn;

        let datosExistePersona = null,
            datosExisteCliente = null,
            arrCodSecuenciaDir: number[]  = [],
            pasoPersona = 0,
            pasoRelacionPersona = 0,
            pasoCliente = 0,
            codClienteAux = null,
            codPersonaAux = null,
            pasoPersonaDireccion = 0

        const { 
            persona, 
            cliente, 
            matrizCliente, 
            arrObjDetalleMatriz, 
            arrObjControlMatriz,
            infEconomica
        } = req.body as CumMatrizClienteInsertInterface;

        const { 
            codPersona, 
            numIdentificacion, 
            tipoIdentificacion, 
            razonSocial, 
            nombres, 
            apellidos,
            nombreComercial,
            codPais
        } = persona;
        const { codEmpresa } = cliente;
        codPersonaAux = codPersona;
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                try {
                    const { data: { data: respExistePersona } } = await SeguridadHelper.getPersona(tipoIdentificacion, numIdentificacion);
                    datosExistePersona = respExistePersona;
                } catch (error) {
                    throw error;
                }
                
                if(!datosExistePersona){
                    
                    try {
                        const { codPersona, ...payloadPersona } = persona;
                        const { data: { data: datosPersona } } = await SeguridadHelper.insert(URL_PERSONA_FIDUNEGOCIO, payloadPersona);    
                        codPersonaAux  = datosPersona.codPersona;
                        pasoPersona = 1;
                    } catch (error) {
                        throw error;
                    }

                    const arrObjDireccion = [
                        {
                            codTipoDir         : 'P',
                            codProvincia       : null,
                            codCanton          : null,
                            codParroquia       : null,
                            direccion          : 'NA',
                            telefono           : '',
                            fax                : '',
                            celular            : '',
                            direccionReferencia: ''
                        }
                    ]

                    const respPersonaDireccion = await this.insertArrObjPersonaDireccion(
                        codPersonaAux, 
                        codPais, 
                        arrObjDireccion
                    );
                    arrCodSecuenciaDir   = respPersonaDireccion;
                    pasoPersonaDireccion = 1;

                }else{
                    try {
    
                        const { codPersona, ...payloadPersona  } = persona;
    
                        await SeguridadHelper.updateSimple(
                            URL_PERSONA_FIDUNEGOCIO,
                            codPersonaAux,
                            payloadPersona
                        );
                        pasoPersona = 2;
                    } catch (error) {
                        throw error;
                    }
                }

                try {
                    const paramsPersonaTipo: PersonaGetByCodTipoPersonaAndNumIdentifInterface ={
                        codEmpresa,
                        numIdentificacion,
                        codTipoPersona: COD_TIPO_PERSONA_CLIENTE
                    }
                    const { data: { data: respExisteCliente } } = await SeguridadHelper.getByCodWithQueryParams(
                        URL_PERSONA_BY_TIPO_PERSONA_AND_NUM_IDENTIF,
                        paramsPersonaTipo
                    );
                    datosExisteCliente = respExisteCliente;

                } catch (error) {
                    throw error;
                }

                if(!datosExisteCliente){
                    
                    await this.insertRelacionPersona(
                        codEmpresa, 
                        codPersonaAux, 
                        COD_TIPO_PERSONA_CLIENTE
                    );
                    pasoRelacionPersona = 1;
                    
                    try {
                        cliente.codPersona = codPersonaAux;

                        const { codCliente, ...payloadCliente } = cliente;
                        payloadCliente.codTipoPersona = COD_TIPO_PERSONA_CLIENTE;
                        
                        const { data: { data: respCliente } } = await VentasHelper.insert(
                            URL_FICHA_BASICA_CLIENTE_FIDUNEGOCIO,
                            payloadCliente
                        );
                        codClienteAux = respCliente?.codCliente;
                        pasoCliente = 1;
                    } catch (error) {
                        throw error;
                    }
                }

                const nombreRazonSocial = tipoIdentificacion == 'R' ? nombreComercial || razonSocial : `${nombres} ${apellidos}`;

                const payloadMatriz = matrizCliente as CumMatrizClienteModel;
                payloadMatriz.codEmpresa = codEmpresa;
                payloadMatriz.codPersona = codPersonaAux;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
                payloadMatriz.tipoIdentificacion = tipoIdentificacion;
                payloadMatriz.codCliente = codClienteAux;

                const codMatriz = await new CumMatrizClienteComponent().insert(
                    cnxTran,
                    payloadMatriz
                );

                await this.insertArrObjMatrizDetalle(
                    cnxTran,
                    codMatriz,
                    arrObjDetalleMatriz
                );

                await this.insertArrObjControles(
                    cnxTran,
                    codEmpresa,
                    codMatriz,
                    arrObjControlMatriz
                );
            
                const clavesActEconomica: ActividadEconomicaClavesInterfae = {
                    codEmpresa,
                    codPersona: codPersonaAux,
                    tipoIdentificacion,
                };
                    
                const payloadActEconimica = await this.buildActividadEconomica(
                    cnxTran,
                    clavesActEconomica,
                    arrObjDetalleMatriz
                );

                const condActEconomica: FidConsBeneAtividadEconomicaGetByCodsInterface = {
                    codEmpresa,
                    codPersona: codPersonaAux,
                    tipoActividadEconomica: tipoIdentificacion == 'R' ? 'J': 'P',
                }

                const [actividadEconomica] = await new FidConsBeneActividadEconomicaComponent().getByCods(
                    cnxTran,
                    condActEconomica
                );
                    
                if(!actividadEconomica){
                    await new FidConsBeneActividadEconomicaComponent().insert(
                        cnxTran,
                        payloadActEconimica
                    );
                }else{
                    await new FidConsBeneActividadEconomicaComponent().updateByCods(
                        cnxTran,
                        condActEconomica,
                        payloadActEconimica
                    );
                }
                
                const condDatoEconomico: FidConsBeneDatosEconomicosGetByCodsInterface = {
                    codEmpresa,
                    codPersona: codPersonaAux,
                    tipoDatoEconomico: tipoIdentificacion == 'R' ? 'J': 'P',
                };

                const [ datoEconomico ] = await new FidConsBeneDatosEconomicosComponent().getByCods(
                    cnxTran,
                    condDatoEconomico
                );

                const payloadDatoEconomico:FidConsBeneDatosEconomicosProcesoInterface = {
                    codEmpresa,
                    codPersona: codPersonaAux,
                    tipoDatoEconomico: tipoIdentificacion == 'R' ? 'J': 'P',
                    sueldoFijo: infEconomica.ingresoRelacionDependencia,
                    gastosFamiliares: infEconomica.gastos,
                    ingMesConyuge: infEconomica.otrosIngresosConyuge,
                    otrosIngresos: infEconomica.otrosIngresos,
                    totalActivos: infEconomica.totalActivos,
                    totalPasivos: infEconomica.totalPasivos,
                    patrimonio: Number(infEconomica.totalActivos) + Number(infEconomica.totalPasivos)
                };

                if(!datoEconomico){
                    await new FidConsBeneDatosEconomicosComponent().insert(
                        cnxTran,
                        payloadDatoEconomico
                    );
                }else{
                    await new FidConsBeneDatosEconomicosComponent().updateByCods(
                        cnxTran,
                        condDatoEconomico,
                        payloadDatoEconomico
                    );
                }

                infEconomica.codMatriz = codMatriz;
                await new CumMatrizClienteInfEconomicaComponent().insert(
                    cnxTran,
                    infEconomica
                );
                
                return {
                    codMatriz
                }
                 
            } catch (error) {

                if (pasoPersona === 2){
                    const payloadPersona = {
                        tipoIdentificacion: datosExistePersona.tipoIdentificacion,
                        numIdentificacion : datosExistePersona.numIdentificacion,
                        razonSocial       : datosExistePersona.razonSocial,
                        nombreComercial   : datosExistePersona.nombreComercial,
                        nombres           : datosExistePersona.nombres,
                        apellidos         : datosExistePersona.apellidos,
                        estCivil          : datosExistePersona.estCivil,
                        codPais           : datosExistePersona.codPais,
                        email             : datosExistePersona.email,
                        fechaNacimiento   : datosExistePersona.fechaNacimiento,
                    };

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersonaAux,
                        payloadPersona
                    );
                }

                if (pasoRelacionPersona === 1){
                    await this.hardDeleteRelacionPersona(
                        codEmpresa,
                        codPersonaAux,
                        COD_TIPO_PERSONA_CLIENTE
                    );
                }

                if (pasoPersonaDireccion === 1){
                    await this.hardDeleteArrObjPersonaDireccion(codPersonaAux, arrCodSecuenciaDir);
                }

                if (pasoPersona === 1){
                    await SeguridadHelper.hardDelete(URL_PERSONA, codPersonaAux);
                }

                if(pasoCliente === 1){
                    await this.hardDeletePersonaCliente(
                        codEmpresa,
                        codClienteAux
                    );
                }

                for(const control of arrObjControlMatriz){
                    if(control.isInserted){
                        await this.hardDeleteArchivo(codEmpresa, control.adjunto);
                    }
                }

                throw error;
            }
        })
    }

    /**
     * @description Actualiza Matriz cliente
     * ingresa y actualiza cum matriz detalle
     * ingresa y actualiza cum matriz control
     * ingresa matriz historico
     * actualiza vts persona cliente
     * actualiza persona 
     * @param req 
     * @returns codMatriz
     */
    update(req: Request) {
        const cnx: CnxInterface = req.conn;
        let datosExistePersona = null,
            datosExisteCliente = null,
            pasoPersona = 0,
            pasoUpdateCliente = 0,
            pasoCliente = 0

        const codMatriz = Number(req.params.codMatriz);
        const codModulo = Number(req.header('codModulo'));
        const codOpcion = Number(req.header('codOpcion'));
        const { 
            persona, 
            cliente, 
            matrizCliente, 
            arrObjIngDetalleMatriz,
            arrObjActDetalleMatriz,
            arrObjElimDetalleMatriz,
            arrObjElimControlMatriz,
            arrObjActControlMatriz,
            arrObjIngControlMatriz,
            infEconomica
        } = req.body as CumMatrizClienteUpdateInterface;

        const { codPersona, numIdentificacion, tipoIdentificacion, razonSocial} = persona;
        const { codEmpresa } = cliente;
        
        return cnx.cnxProceso.transaction(async (conn: EntityManager) => {
            try {
                const cnxTran: CnxInterface = {
                    cnxConsulta: cnx.cnxConsulta,
                    cnxProceso : conn
                };

                try {
                    const { data: { data: respExistePersona } } = await SeguridadHelper.getPersona(tipoIdentificacion, numIdentificacion);
                    datosExistePersona = respExistePersona;
                } catch (error) {
                    throw error;
                } 

                try {                    
                    const { codPersona, ...payloadPersona  } = persona;

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                    pasoPersona = 1;

                } catch (error) {                   
                    throw error;
                }

                try {                    
                    const { data: { data: respExisteCliente } } = await VentasHelper.getByCod(
                        URL_CLIENTE,
                        codEmpresa,
                        cliente.codCliente
                    );

                    datosExisteCliente = respExisteCliente;
                    pasoUpdateCliente = 1;
                } catch (error) {
                    throw error;
                }

                try {
                    const { codCliente, codPersona, codEmpresa, ...payloadCliente } = cliente;
                    payloadCliente.codTipoPersona = COD_TIPO_PERSONA_CLIENTE;
                        
                    await VentasHelper.updateWithTwoParams(
                        URL_FICHA_BASICA_CLIENTE_FIDUNEGOCIO,
                        codEmpresa,
                        codCliente,
                        payloadCliente
                    );
                    
                    pasoCliente = 1;

                } catch (error) {
                    throw error;
                }
                const nombreRazonSocial = tipoIdentificacion == 'R' ? persona.nombreComercial || razonSocial : `${persona.nombres} ${persona.apellidos}`;
                
                const payloadMatriz = matrizCliente as CumMatrizClienteModel;
                payloadMatriz.nombreRazonSocial = nombreRazonSocial;
                payloadMatriz.numIdentificacion = numIdentificacion;
            
                await new CumMatrizClienteComponent().updateByCodMatriz(
                    cnxTran,
                    codMatriz,
                    payloadMatriz
                );

                if(arrObjIngDetalleMatriz.length > 0)
                    await this.insertArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjIngDetalleMatriz
                    );

                if(arrObjActDetalleMatriz.length > 0)     
                    await this.updateArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjActDetalleMatriz
                    );

                if(arrObjElimDetalleMatriz.length > 0)   
                    await this.harDeleteArrObjMatrizDetalle(
                        cnxTran,
                        codMatriz,
                        arrObjElimDetalleMatriz
                    );

                if(arrObjIngDetalleMatriz.length > 0)
                    await this.insertArrObjControles(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjIngControlMatriz
                    );

                if(arrObjActControlMatriz.length > 0)
                    await this.updateArrObjControles(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjActControlMatriz
                    );

                if(arrObjElimControlMatriz.length > 0)   
                    await this.harDeleteArrObjMatrizControl(
                        cnxTran,
                        codEmpresa,
                        codMatriz,
                        arrObjElimControlMatriz
                    );
                
                await this.insertMatrizHistorico(
                    cnxTran,
                    codEmpresa,
                    codMatriz,
                    codModulo,
                    codOpcion
                );

                const clavesActEconomica: ActividadEconomicaClavesInterfae = {
                    codEmpresa,
                    codPersona,
                    tipoIdentificacion,
                };

                const arrObjDetalleMatriz = await conn.find(CumMatrizDetalleModel, {
                    where: { codMatriz },
                });
                
                const payloadActEconimica = await this.buildActividadEconomica(
                    cnxTran,
                    clavesActEconomica,
                    arrObjDetalleMatriz
                );

                const condActEconomica: FidConsBeneAtividadEconomicaGetByCodsInterface = {
                    codEmpresa,
                    codPersona,
                    tipoActividadEconomica: tipoIdentificacion == 'R' ? 'J': 'P',
                }

                const [actividadEconomica] = await new FidConsBeneActividadEconomicaComponent().getByCods(
                    cnxTran,
                    condActEconomica
                );
                    
                if(!actividadEconomica){
                    await new FidConsBeneActividadEconomicaComponent().insert(
                        cnxTran,
                        payloadActEconimica
                    );
                }else{
                    await new FidConsBeneActividadEconomicaComponent().updateByCods(
                        cnxTran,
                        condActEconomica,
                        payloadActEconimica
                    );
                }
                
                const condDatoEconomico: FidConsBeneDatosEconomicosGetByCodsInterface = {
                    codEmpresa,
                    codPersona,
                    tipoDatoEconomico: tipoIdentificacion == 'R' ? 'J': 'P',
                };

                const [ datoEconomico ] = await new FidConsBeneDatosEconomicosComponent().getByCods(
                    cnxTran,
                    condDatoEconomico
                );

                const payloadDatoEconomico:FidConsBeneDatosEconomicosProcesoInterface = {
                    codEmpresa,
                    codPersona,
                    tipoDatoEconomico: tipoIdentificacion == 'R' ? 'J': 'P',
                    sueldoFijo: infEconomica.ingresoRelacionDependencia,
                    gastosFamiliares: infEconomica.gastos,
                    ingMesConyuge: infEconomica.otrosIngresosConyuge,
                    otrosIngresos: infEconomica.otrosIngresos,
                    totalActivos: infEconomica.totalActivos,
                    totalPasivos: infEconomica.totalPasivos,
                    patrimonio: Number(infEconomica.totalActivos) + Number(infEconomica.totalPasivos)
                };

                if(!datoEconomico){
                    await new FidConsBeneDatosEconomicosComponent().insert(
                        cnxTran,
                        payloadDatoEconomico
                    );
                }else{
                    await new FidConsBeneDatosEconomicosComponent().updateByCods(
                        cnxTran,
                        condDatoEconomico,
                        payloadDatoEconomico
                    );
                }

                infEconomica.codMatriz = codMatriz;
                await new CumMatrizClienteInfEconomicaComponent().update(
                    cnxTran,
                    codMatriz,
                    infEconomica.periodo,
                    infEconomica
                );

                return {
                    codMatriz
                }
                
            } catch (error) {
                if (pasoPersona === 1){

                    const payloadPersona = {
                        tipoIdentificacion: datosExistePersona.tipoIdentificacion,
                        numIdentificacion : datosExistePersona.numIdentificacion,
                        razonSocial       : datosExistePersona.razonSocial,
                        nombreComercial   : datosExistePersona.nombreComercial,
                        nombres           : datosExistePersona.nombres,
                        apellidos         : datosExistePersona.apellidos,
                        estCivil          : datosExistePersona.estCivil,
                        codPais           : datosExistePersona.codPais,
                        email             : datosExistePersona.email,
                        fechaNacimiento   : datosExistePersona.fechaNacimiento,
                    };

                    await SeguridadHelper.updateSimple(
                        URL_PERSONA_FIDUNEGOCIO,
                        codPersona,
                        payloadPersona
                    );
                }

                if(pasoUpdateCliente == 1){
                    const payloadCliente = {
                        codTipoPersona   : COD_TIPO_PERSONA_CLIENTE,
                        codTipoCliente   : datosExisteCliente.codTipoCliente,
                        estCliente       : datosExisteCliente.estCliente
                    }

                    await VentasHelper.updateWithTwoParams(
                        URL_FICHA_BASICA_CLIENTE_FIDUNEGOCIO,
                        codEmpresa,
                        cliente.codCliente,
                        payloadCliente
                    );
                }

                for(const control of arrObjIngControlMatriz){
                    if(control.isInserted){
                        await this.hardDeleteArchivo(codEmpresa, control.adjunto);
                    }
                }

                throw error;
            } 
        });
    }

    async buildActividadEconomica(
        cnx: CnxInterface,
        claves: ActividadEconomicaClavesInterfae,
        detalleMatriz: CumMatrizDetalleProcesoInterface[]
    ){
        const { codEmpresa, codPersona, tipoIdentificacion } = claves;

        let codCatalogoTipo = null;
        for(const det of detalleMatriz){
            const { codSeccionCatalogo, codCatalogo } = det;
            const [ seccionCatalogo ] = await new CumSeccionCatalogoComponent().getBySecSeccionCatalogo(
                cnx,
                codSeccionCatalogo
            );
            if(seccionCatalogo && seccionCatalogo.codCatalogo === 1){
                codCatalogoTipo = codCatalogo;
            }
        }
        
        const catalogoAct = detalleMatriz.find(item => item.codActividad > 0);

        const [ actividad ] = await new CumActividadComponent().getByCodActividad(
            cnx,
            catalogoAct.codActividad
        );

        const [ catalogo ] = await new CumCatalogoComponent().getByCodCatalogo(
            cnx,
            codCatalogoTipo
        );
        
        const payloadActEconimica:FidConsBeneAtividadEconomicaProcesoInterface = {
            codEmpresa,
            codPersona,
            tipoActividadEconomica: tipoIdentificacion == 'R' ? 'J': 'P',
            situacionLaboral: catalogo.codAdicional,
            actEconomicaEmpresa: catalogo.codAdicional == 'I' ? actividad.descripcion : '',
            actEconomicaNegocio: catalogo.codAdicional == 'E' ? actividad.descripcion : '',
            codigoActividadUaf: actividad.codigo
        };

        return payloadActEconimica;
    }

    private async insertRelacionPersona(
        codEmpresa: number,
        codPersona: number,
        codTipoPersona: number
    ) {
        try {
            const objRelacionPersona: RelacionPersonaProcesoInterface = {
                codEmpresa,
                codPersona,
                codTipoPersona
            };
            
            await SeguridadHelper.insert(URL_RELACION_PERSONA, objRelacionPersona);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertArrObjPersonaDireccion(
        codPersona: number,
        codPais: number,
        arrObjIngPersonaDireccion: PersonaDireccionProcesoInterface[]
    ) {
        try {
            const objPersonaDireccion: PersonaDireccionInsertInterface = {
                codPersona,
                codPais,
                arrObjPersonaDireccion: arrObjIngPersonaDireccion
            };

            const { data: { data: respPersonaDireccion } } = await SeguridadHelper.insert(URL_PERSONA_DIRECCION, objPersonaDireccion);

            return respPersonaDireccion.arrCodSecuenciaDir;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteRelacionPersona(
        codEmpresa: number,
        codPersona: number,
        codTipoPersona: number
    ) {
        try {
            const objRelacionPersona: RelacionPersonaProcesoInterface = {
                codEmpresa,
                codPersona,
                codTipoPersona
            };

            await SeguridadHelper.hardDeleteWithQueryParams(URL_RELACION_PERSONA, objRelacionPersona);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeletePersonaCliente(
        codEmpresa: number,
        codCliente: number,
    ) {
        try {
            
            await VentasHelper.hardDeleteByCods(URL_CLIENTE, codEmpresa, codCliente);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArrObjPersonaDireccion(
        codPersona: number,
        arrElimCodSecuenciaDir: number[]
    ) {
        try {
            const objPersonaDireccion: PersonaDireccionHardDeleteInterface = {
                codPersona,
                listaCodSecuenciaDir: arrElimCodSecuenciaDir.join()
            };

            await SeguridadHelper.hardDeleteWithQueryParams(URL_PERSONA_DIRECCION, objPersonaDireccion);

            return true;
        } catch (error) {
            throw error;   
        }
    }

    private async insertArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrObjDetalle: CumMatrizDetalleProcesoInterface[],
    ) {
        try {

            for(const det of arrObjDetalle){
                det.secDetalle = 1;
                
                const [matrizDet] = await cnx.cnxProceso.find(CumMatrizDetalleModel, {
                    where: { codMatriz, codSeccion: det.codSeccion },
                    order: { secDetalle : 'DESC'},
                });
                
                if(matrizDet)
                    det.secDetalle = matrizDet.secDetalle + 1;

                det.codMatriz = codMatriz;
                await new CumMatrizDetalleComponent().insert(
                    cnx,
                    det
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertArrObjControles(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjDetalle: ArrObjControlMatrizInterface[],
    ) {
        try {

            for(const det of arrObjDetalle){
                const { adjunto } = det;
                det.codMatriz = codMatriz;

                if (det.adjunto) {
                    const rutaGenerada = await this.insertArchivo(codEmpresa, adjunto);
                    det.adjunto = rutaGenerada;
                    det.isInserted = true;
                }

                await new CumMatrizControlesComponent().insert(
                    cnx,
                    det
                );
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async updateArrObjControles(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjControl: ArrObjControlMatrizInterface[],
    ) {
        try {

            for(const det of arrObjControl){
                const { adjunto, codControl } = det;
                det.codMatriz = codMatriz;

                const [ control ] = await new CumMatrizControlesComponent().getByCodMatrizAndCodControl(
                    cnx,
                    codMatriz,
                    codControl
                );

                if(adjunto.length > 0 && control.adjunto !== adjunto){
                    const rutaGenerada = await this.insertArchivo(codEmpresa, adjunto);
                    det.adjunto = rutaGenerada;
                }

                await new CumMatrizControlesComponent().update(
                    cnx,
                    codMatriz,
                    codControl,
                    det
                );
                
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async hardDeleteArchivo(codEmpresa: number, nombreArchivo: string) {
        try {
            const payload = {
                codEmpresa,
                nombreArchivo
            };

            await ArchivoHelper.hardDelete(URL_ARCHIVO_BASE64, payload);

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertArchivo(codEmpresa: number, archivoB64: string) {
        try {
            const payload = {
                codEmpresa,
                archivo: archivoB64
            };

            const { data: { data: respIngArchivo } } = await ArchivoHelper.insert(URL_ARCHIVO_BASE64, payload);

            return respIngArchivo.nombreArchivo;
        } catch (error) {
            throw error;
        }
    }

    private async updateArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrActObjDetalle: CumMatrizDetalleProcesoInterface[],
    ) {
        try {

            for(const det of arrActObjDetalle){
                det.codMatriz = codMatriz;

                const objCond: CumMatrizDetalleUpdateCondInterface = {
                    codMatriz,
                    codSeccion: det.codSeccion,
                    secDetalle: det.secDetalle
                };

                await new CumMatrizDetalleComponent().updateByCods(
                    cnx,
                    objCond,
                    det
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async harDeleteArrObjMatrizDetalle(
        cnx: CnxInterface,
        codMatriz: number,
        arrObjElimDetalle: ArrObjElimDetalleMatrizInterface[],
    ) {
        try {

            for(const det of arrObjElimDetalle){

                const objCond: CumMatrizDetalleUpdateCondInterface = {
                    codMatriz,
                    ...det
                };

                await new CumMatrizDetalleComponent().hardDelete(
                    cnx,
                    objCond,
                );
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async harDeleteArrObjMatrizControl(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        arrObjElimControl: number[],
    ) {
        try {

            for(const codControl of arrObjElimControl){

                await new CumMatrizControlesComponent().hardDelete(
                    cnx,
                    codMatriz,
                    codControl
                );

                const [ control ] = await new CumMatrizControlesComponent().getByCodMatrizAndCodControl(
                    cnx,
                    codMatriz,
                    codControl
                );

                if(control && control.adjunto)
                    this.hardDeleteArchivo(codEmpresa, control.adjunto)
            }

            return true;
        } catch (error) {
            throw error;
        }
    }

    private async insertMatrizHistorico(
        cnx: CnxInterface,
        codEmpresa: number,
        codMatriz: number,
        codModulo: number,
        codOpcion: number
    ) {
        try {
            let secHistorico = 1;
            
            const [ matrizHistorico ] = await new CumMatrizHistoricoComponent().getMaxSecHistorico(
                cnx,
                codMatriz
            );

            if(matrizHistorico)
                secHistorico = matrizHistorico?.secHistorico + 1;
            
        let archivoPdf = await axios
        .get(
        `${URL_MS_ARCHIVO}${URL_GENERAR_PDF}?tipoReporte=pdf&idReporte=${COD_REPORTE_MATRIZ_CLIENTE}&codEmpresa=${codEmpresa}&codMatriz=${codMatriz}&base64=1`,
        { 
            headers: { Authorization : `Bearer ${ global.token }`,
                codModulo,
                codOpcion
            }
        }  
        )
        .then((res)=>res.data)
        .catch((err)=>err.response.data);

        if (archivoPdf === null) throw("Error al generar archivo");
                
        if (archivoPdf==undefined) throw new Error("Error al generar archivo");
            
        const responseFile = await axios.post(
            `${URL_MS_ARCHIVO}${URL_GUARDAR_PDF}`,
            {
                codEmpresa,    
                "archivo":`data:application/pdf;base64,${archivoPdf.archivo}`
            },
            { 
                headers: { Authorization : `Bearer ${ global.token }`,
                codModulo,
                codOpcion
                }
              }
        );
        if (!responseFile) throw new Error("Sin respuesta del servicio de archivos");    
        if (!responseFile.data.data.nombreArchivo) throw new Error("Sin respuesta del servicio de archivos - nombreArchivo");    


        const payloadMatrizHistorico: CumMatrizHistoricoProcesoInterface = {
                codMatriz,
                secHistorico,
                rutaArchivo: responseFile.data.data.nombreArchivo,
                estado: "A"
            };

            await new CumMatrizHistoricoComponent().insert(
                cnx, 
                payloadMatrizHistorico
            );

            return true;

        } catch (error) {
            throw error;
        }
    }

    delete(req: Request) {
        throw new Error('Method not implemented.');
    }
    
}