import { 
    validId,
    validNumeroMinMax, 
    validNumeroMinMaxHasta 
} from '@viamatica/mv3-lib-back-validaciones';

export const bodyChequeraDet = {
    nroSerieInicial      : validNumeroMinMax('nroSerieInicial', 1, 9999999999 ),
    nroSerieFinal        : validNumeroMinMaxHasta('nroSerieFinal', 'nroSerieInicial', 9999999999)
};

export const bodyArrIngChequeraDet = {
    ...bodyChequeraDet
};