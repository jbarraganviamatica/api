import { ControllerInterface } from "../../../interfaces/configuracion/controller.interface";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";
import { Request } from "express";
import { CnxInterface } from '../../../interfaces/configuracion/cnx.interface';
import FidNegocioComponent from "../negocio/component";
import FidNegocioClienteComponent from "../negocio-cliente/component";
import FidNegocioRendicionCtaDocComponent from "../negocio-rend-cta-doc/component";
import FidNegocioDocumentacionComponent from "../negocio-documentacion/component";
import FidNegocioPatrimonioComponent from "../negocio-patrimonio/component";
import FidNegocioConstituyenteComponent from "../negocio-constituyente/component";
import FidNegocioBeneficiarioComponent from "../negocio-beneficiario/component";

export default class FidNegocioFiduciarioController implements ControllerInterface {

    getAll(req: Request) {
        throw new Error("Method not implemented.");
    }

    /**
     * @description Lista negocio fiduciario
     * @param req
     * @returns object
     */
     async getByCodNegocioEmpresa(req: Request) {
        try {
            const cnx: CnxInterface = req.conn;
            const codNegocioEmpresa = Number(req.params.codNegocioEmpresa);

            let datos = {}

            const [ datosGenerales ] = await new FidNegocioComponent().getByCodNegocioEmpresa(
                cnx,
                codNegocioEmpresa
            );
            
            if(!datosGenerales)
                throw new Error(NO_EXISTE_REGISTRO('negocio'));

            const { codNegocio } = datosGenerales
            
            const datosClientFactura  = await new FidNegocioClienteComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            datos = {
                datosGenerales: {
                    ...datosGenerales,
                    clienteFactura: datosClientFactura
                }
            }
            
            const datosRendicionCta  = await new FidNegocioRendicionCtaDocComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            const datosDocumentacion  = await new FidNegocioDocumentacionComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            const datosPatrimonio  = await new FidNegocioPatrimonioComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            const datosConstituyentes  = await new FidNegocioConstituyenteComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            const datosBeneficiario  = await new FidNegocioBeneficiarioComponent().getByCodNegocio(
                cnx,
                codNegocio
            );

            datos = {
                ...datos,
                constituyentes: datosConstituyentes,
                beneficiarios: datosBeneficiario,
                descripcionPatrimonioAporte: datosPatrimonio,
                documentacion: datosDocumentacion,
                rendicionCuentas: datosRendicionCta
            }

            return datos;

        } catch (error) {
            throw error;
        }
    }

    insert(req: Request) {
        throw new Error("Method not implemented.");
    }

    update(req: Request) {
        throw new Error("Method not implemented.");
    }

    delete(req: Request) {
        throw new Error("Method not implemented.");
    }
    
}