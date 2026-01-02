import axios from 'axios';

// Interfaces baseadas no retorno padrão da FIPE
export interface FipeItem {
    Label: string;
    Value: string;
}

// Códigos de Tipo de Veículo FIPE:
// 1 = Carro, 2 = Moto, 3 = Caminhão
const TIPO_VEICULO = {
    CARRO: 1,
    MOTO: 2,
    CAMINHAO: 3
};

const api = axios.create({
    baseURL: '/api/fipe'
});

export const FipeService = {
    // 1. Consulta a Tabela de Referência (Mês vigente)
    getTabelaReferencia: async (): Promise<number> => {
        try {
            const { data } = await api.post('', { endpoint: 'ConsultarTabelaDeReferencia' });
            // Retorna o código da tabela mais recente (primeiro item)
            return data[0]?.Codigo || 306; // Fallback se falhar
        } catch (error) {
            console.error("Erro Tabela Referência", error);
            return 306;
        }
    },

    // 2. Consulta Marcas de Caminhões
    getMarcas: async (codigoTabela: number): Promise<FipeItem[]> => {
        const { data } = await api.post('', {
            endpoint: 'ConsultarMarcas',
            codigoTabelaReferencia: codigoTabela,
            codigoTipoVeiculo: TIPO_VEICULO.CAMINHAO
        });
        return data;
    },

    // 3. Consulta Modelos de uma Marca
    getModelos: async (codigoTabela: number, codigoMarca: number): Promise<FipeItem[]> => {
        const { data } = await api.post('', {
            endpoint: 'ConsultarModelos',
            codigoTabelaReferencia: codigoTabela,
            codigoTipoVeiculo: TIPO_VEICULO.CAMINHAO,
            codigoMarca: codigoMarca
        });
        return data.Modelos || [];
    },

    // 4. Consulta Valore Final (Ano Modelo)
    getAnoModelo: async (codigoTabela: number, codigoMarca: number, codigoModelo: number): Promise<FipeItem[]> => {
        const { data } = await api.post('', {
            endpoint: 'ConsultarAnoModelo',
            codigoTabelaReferencia: codigoTabela,
            codigoTipoVeiculo: TIPO_VEICULO.CAMINHAO,
            codigoMarca: codigoMarca,
            codigoModelo: codigoModelo
        });
        return data;
    }
};
