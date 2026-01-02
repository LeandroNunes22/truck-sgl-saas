import React, { useEffect, useState } from 'react';
import { FipeService, FipeItem } from '@/services/fipe';
import { Truck, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VehicleSelectProps {
  onSelect: (veiculo: string) => void;
  className?: string;
  error?: string;
}

export function VehicleSelect({ onSelect, className, error }: VehicleSelectProps) {
  const [loading, setLoading] = useState(false);
  const [tabelaRef, setTabelaRef] = useState<number>(0);

  const [marcas, setMarcas] = useState<FipeItem[]>([]);
  const [modelos, setModelos] = useState<FipeItem[]>([]);

  const [selectedMarca, setSelectedMarca] = useState<string>('');
  const [selectedModelo, setSelectedModelo] = useState<string>('');

  // 1. Ao montar, busca Tabela de Referência e Marcas
  useEffect(() => {
    async function initFipe() {
      setLoading(true);
      const codigoTabela = await FipeService.getTabelaReferencia();
      setTabelaRef(codigoTabela);

      const listaMarcas = await FipeService.getMarcas(codigoTabela);
      setMarcas(listaMarcas);
      setLoading(false);
    }
    initFipe();
  }, []);

  // 2. Ao selecionar marca, busca modelos
  const handleMarcaChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const codMarca = e.target.value;
    setSelectedMarca(codMarca);
    setSelectedModelo('');
    setModelos([]);

    // Limpa a seleção no pai para evitar inconsistência
    onSelect('');

    if (codMarca) {
      setLoading(true);
      const listaModelos = await FipeService.getModelos(tabelaRef, Number(codMarca));
      setModelos(listaModelos);
      setLoading(false);
    }
  };

  // 3. Ao selecionar modelo, notifica o pai
  const handleModeloChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const codModelo = e.target.value;
    setSelectedModelo(codModelo);

    // Encontra os nomes para salvar (ex: "Scania - R450")
    // Converte para String para garantir igualdade mesmo se API retornar numero
    const nomeMarca = marcas.find(m => String(m.Value) === String(selectedMarca))?.Label;
    const nomeModelo = modelos.find(m => String(m.Value) === String(codModelo))?.Label;

    if (nomeMarca && nomeModelo) {
      onSelect(`${nomeMarca} - ${nomeModelo}`);
    }
  };

  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
        <Truck className="h-4 w-4 text-blue-500" />
        Seleção Veículo (FIPE)
        {loading && <Loader2 className="h-3 w-3 animate-spin text-slate-400" />}
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Select Marca */}
        <select
          className={cn(
            "w-full border rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition",
            error ? "border-red-500" : "border-slate-300"
          )}
          value={selectedMarca}
          onChange={handleMarcaChange}
          disabled={loading && marcas.length === 0}
        >
          <option value="">Selecione a Marca...</option>
          {marcas.map(m => (
            <option key={m.Value} value={m.Value}>{m.Label}</option>
          ))}
        </select>

        {/* Select Modelo */}
        <select
          className={cn(
            "w-full border rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-blue-500 outline-none text-sm transition",
            !selectedMarca ? "bg-slate-50 text-slate-400 cursor-not-allowed" : ""
          )}
          value={selectedModelo}
          onChange={handleModeloChange}
          disabled={!selectedMarca || loading}
        >
          <option value="">Selecione o Modelo...</option>
          {modelos.map(m => (
            <option key={m.Value} value={m.Value}>{m.Label}</option>
          ))}
        </select>
      </div>
      {error && <span className="text-red-500 text-xs mt-1">{error}</span>}
    </div>
  );
}
