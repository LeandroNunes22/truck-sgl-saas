import axios from 'axios';

interface NominatimResult {
    lat: string;
    lon: string;
    display_name: string;
}

const getCoordinates = async (address: string): Promise<{ lat: number; lon: number } | null> => {
    try {
        // Nominatim exige um User-Agent válido.
        // Como estamos no browser, o browser envia o dele, mas é boa prática adicionar parâmetros extras de país.
        const response = await axios.get<NominatimResult[]>('https://nominatim.openstreetmap.org/search', {
            params: {
                q: address,
                format: 'json',
                limit: 1,
                countrycodes: 'br', // Foca no Brasil
                addressdetails: 1
            }
        });

        if (response.data && response.data.length > 0) {
            return {
                lat: parseFloat(response.data[0].lat),
                lon: parseFloat(response.data[0].lon)
            };
        }
        return null;
    } catch (error) {
        console.error(`Erro ao geocodificar ${address}:`, error);
        return null;
    }
};

// Fórmula de Haversine para calcular distância em linha reta entre dois pontos
const calculateHaversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Raio da Terra em km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distância em km
};

export const calculateDistance = async (origin: string, destination: string): Promise<number> => {
    console.log(`Calculando rota de ${origin} para ${destination}...`);

    const coordsOrigin = await getCoordinates(origin);
    const coordsDest = await getCoordinates(destination);

    if (!coordsOrigin || !coordsDest) {
        throw new Error("Não foi possível encontrar uma das localizações.");
    }

    const linearDistance = calculateHaversineDistance(
        coordsOrigin.lat, coordsOrigin.lon,
        coordsDest.lat, coordsDest.lon
    );

    // Fator de correção rodoviário: 
    // Estradas não são linhas retas. O fator 1.2 é uma aproximação comum (distância Manhattan/Euclidiana mix).
    const ROAD_FACTOR = 1.2;

    return Math.round(linearDistance * ROAD_FACTOR);
};
