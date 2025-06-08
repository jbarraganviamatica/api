import PDFDocument from "pdfkit-table";
import { BanReimpresionChequeGetAllDatosListInterface } from "../../../interfaces/bancos/reimpresion-cheque/banReimpresionCheque.interface";
import ConfReimpresionChequeComponent from "../../configuracion/reimpresion-cheque/component";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";

export const buildPdf = async (
    cnx: CnxInterface,
    codEmpresa: number, 
    datosListado: BanReimpresionChequeGetAllDatosListInterface[]
) => {
    try {
        const [{
            codBanco,
            nomBeneficiarioReporte,
            valorReporte,
            valorTexto,
            fechaReporte
        }] = datosListado

        const [ configReporte ] = await new ConfReimpresionChequeComponent().getByCodBanco(
            cnx,
            codEmpresa,
            codBanco
        );
        
        if (!configReporte)
            throw new Error(NO_EXISTE_REGISTRO('config reporte'));

        const {
            widthDoc,
            heightDoc,
            font1,
            fontSizeNomBeneficiario,
            fontSizeValorMovimiento,
            fontSizeValorTexto,
            fontSizeFecMovimiento,
            coordXYNomBeneficiario,
            coordXYValorMovimiento,
            coordXYValorTexto,
            coordXYFecMovimiento
        } = configReporte;

        const arrCoordNomBeneficiario = coordXYNomBeneficiario.split('/');
        const arrCoordValorMovimiento = coordXYValorMovimiento.split('/');
        const arrCoordValorTexto      = coordXYValorTexto.split('/');
        const arrCoordFecMovimiento   = coordXYFecMovimiento.split('/');

        // Las dimensiones están en puntos PostScript. 1 cm = 28,3465 pt

        const widthPdf  = widthDoc;
        const heightPdf = heightDoc;

        const doc = new PDFDocument({ margin: 14.1732, size: [ widthPdf, heightPdf ]});

        doc.font(font1);

        doc.fontSize(fontSizeNomBeneficiario)
            .text(`${ nomBeneficiarioReporte }`, 
                Number(arrCoordNomBeneficiario[0]), 
                Number(arrCoordNomBeneficiario[1]));
        
        doc.fontSize(fontSizeValorMovimiento)
            .text(`${ valorReporte }`, 
                Number(arrCoordValorMovimiento[0]), 
                Number(arrCoordValorMovimiento[1])
            );

        doc.fontSize(fontSizeValorTexto)
            .text(`${ valorTexto }`, 
                Number(arrCoordValorTexto[0]), 
                Number(arrCoordValorTexto[1]));

        doc.fontSize(fontSizeFecMovimiento)
            .text(`${ fechaReporte }`, 
                Number(arrCoordFecMovimiento[0]), 
                Number(arrCoordFecMovimiento[1]));

        datosListado.shift();

        if (datosListado.length > 0) {
            for (const reg of datosListado)  {
                doc.addPage()
                    .fontSize(fontSizeNomBeneficiario)
                    .text(`${ reg.nomBeneficiarioReporte }`, 
                        Number(arrCoordNomBeneficiario[0]), 
                        Number(arrCoordNomBeneficiario[1]));
                
                doc.fontSize(fontSizeValorMovimiento)
                    .text(`${ reg.valorReporte }`, 
                        Number(arrCoordValorMovimiento[0]), 
                        Number(arrCoordValorMovimiento[1]));
    
                doc.fontSize(fontSizeValorTexto)
                    .text(`${ reg.valorTexto }`, 
                        Number(arrCoordValorTexto[0]), 
                        Number(arrCoordValorTexto[1])
                    );
    
                doc.fontSize(fontSizeFecMovimiento)
                    .text(`${ reg.fechaReporte }`, 
                        Number(arrCoordFecMovimiento[0]), 
                        Number(arrCoordFecMovimiento[1]));
            }
        }

        return doc;
    } catch (error) {
        throw error;
    }
};