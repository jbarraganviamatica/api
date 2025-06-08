import { DateTime } from "luxon";

export const getFechaActualHelper = (): string => DateTime.now().toISODate();

export const getFechaHoraMilSegActualHelper = (): string => DateTime.now().toFormat('yyyyLLddHHmmssSSS');

export const getHoraActualHelper = (): string => DateTime.now().toFormat('HH:mm:ss');

export const getDiasDifByFechasHelper = (fecHasta: string, fecDesde: string): number => {
    const hasta = DateTime.fromISO(fecHasta);
    const desde = DateTime.fromISO(fecDesde);

    const dif  = hasta.diff(desde, 'days');
    const dias = dif.toObject().days;
    
    return dias;
};

export const getHorasDifByFechasHelper = (fecHasta: string, fecDesde: string): number => {
    const hasta = DateTime.fromISO(fecHasta);
    const desde = DateTime.fromISO(fecDesde);

    const dif   = hasta.diff(desde, 'hours');
    const horas = dif.toObject().hours;
    
    return horas;
};

export const getFechaSiguienteByNumDiasHelper = (fecha: string, numDias: number): string => {
    return DateTime.fromISO(fecha).plus({ days: numDias }).toISODate();
}