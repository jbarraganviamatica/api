import { Response } from "express";
import { uid } from "uid";
import xl from "excel4node";
import { bind } from "lodash";
import { CnxInterface } from "../../../interfaces/configuracion/cnx.interface";
import { BanReimpresionChequeGetAllDatosListInterface } from "../../../interfaces/bancos/reimpresion-cheque/banReimpresionCheque.interface";
import ConfReimpresionChequeComponent from "../../configuracion/reimpresion-cheque/component";
import { NO_EXISTE_REGISTRO } from "../../../globals/seguridad/mensajes";

export const buildXls = async (
    cnx: CnxInterface,
    codEmpresa: number,
    datosListado: BanReimpresionChequeGetAllDatosListInterface[],
    res: Response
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
            font1,
            fontSizeNomBeneficiario,
            fontSizeValorMovimiento,
            fontSizeValorTexto,
            fontSizeFecMovimiento
        } = configReporte;
        
        let libro = new xl.Workbook({
            defaultFont: {
                name: font1
            }
        });

        let nomReporte = 'reporte_cheques';

        let hoja = libro.addWorksheet('Hoja1');

        hoja.column(1).setWidth(4);

        hoja.cell(1, 2)
            .string(nomBeneficiarioReporte)
            .style({
                font: { size: fontSizeNomBeneficiario }
            });

        hoja.cell(1, 6)
            .string(valorReporte)
            .style({
                font: { size: fontSizeValorMovimiento }
            });

        hoja.cell(3, 2, 3, 6, true)
            .string(valorTexto)
            .style({
                font: { size: fontSizeValorTexto },
                alignment: { 
                    vertical: ['top'],
                    wrapText: true 
                }
            });

        hoja.cell(6, 1)
            .string(fechaReporte)
            .style({
                font: { size: fontSizeFecMovimiento }
            });
        
        const reporte = await libro.writeToBuffer();

		return bind(sendXlsx, null, res, reporte, nomReporte);
    } catch (error) {
        throw error;
    }
}

const sendXlsx = (
    res: Response, 
    reporte: any, 
    nomReporte: string
) => {
    res.status(200);
	res.type("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
	res.set({
	  "Cache-Control": "no-cache",
	  "Content-Length": reporte.byteLength,
	  "Content-Disposition": "attachment; filename=" + `${ nomReporte || uid() }.xlsx`,
	});
	res.end(Buffer.from(reporte, "base64"));
};