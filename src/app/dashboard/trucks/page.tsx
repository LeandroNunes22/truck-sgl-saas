
"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Search, Trash2, Truck } from 'lucide-react';
import { FipeService } from '@/services/fipe'; // Assuming this exists or imports correct types

interface TruckType {
    id: string;
    plate: string;
    brand: string;
    model: string;
    year: number | null;
    capacity_kg: number | null;
}

export default function TrucksPage() {
    const [trucks, setTrucks] = useState<TruckType[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTruck, setNewTruck] = useState({ plate: '', brand: '', model: '', year: new Date().getFullYear(), capacity_kg: 0 });

    useEffect(() => {
        fetchTrucks();
    }, []);

    const fetchTrucks = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('trucks')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setTrucks(data || []);
        } catch (error) {
            console.error('Erro ao buscar veículos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTruck = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTruck.plate || !newTruck.model) return;

        try {
            const { error } = await supabase.from('trucks').insert([newTruck]);
            if (error) throw error;

            setIsModalOpen(false);
            setNewTruck({ plate: '', brand: '', model: '', year: new Date().getFullYear(), capacity_kg: 0 });
            fetchTrucks();
        } catch (error) {
            alert('Erro ao cadastrar veículo');
            console.error(error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Tem certeza que deseja excluir?")) return;
        try {
            const { error } = await supabase.from('trucks').delete().eq('id', id);
            if (error) throw error;
            setTrucks(trucks.filter(t => t.id !== id));
        } catch (error) {
            alert("Erro ao excluir");
        }
    };

    const filteredTrucks = trucks.filter(t =>
        t.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.model.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Veículos</h2>
                    <p className="text-slate-500">Gerencie sua frota de caminhões.</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar placa/modelo..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        <Plus className="h-4 w-4" /> Novo
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Carregando...</div>
                ) : filteredTrucks.length === 0 ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Truck className="h-8 w-8 text-slate-400" />
                        </div>
                        <p>Nenhum veículo encontrado.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                        {filteredTrucks.map((truck) => (
                            <div key={truck.id} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition bg-white relative group">
                                <button
                                    onClick={() => handleDelete(truck.id)}
                                    className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>

                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                                        <Truck className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">{truck.brand} {truck.model}</h3>
                                        <p className="text-sm text-slate-500">{truck.year}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Placa</span>
                                        <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">{truck.plate}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Capacidade</span>
                                        <span className="font-medium text-slate-700">{truck.capacity_kg} kg</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in-up">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Novo Veículo</h3>
                        <form onSubmit={handleAddTruck} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Placa *</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder='ABC-1234'
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase"
                                        value={newTruck.plate}
                                        onChange={e => setNewTruck({ ...newTruck, plate: e.target.value.toUpperCase() })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Ano</label>
                                    <input
                                        type="number"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={newTruck.year}
                                        onChange={e => setNewTruck({ ...newTruck, year: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Marca</label>
                                <input
                                    type="text"
                                    placeholder='Ex: Scania'
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newTruck.brand}
                                    onChange={e => setNewTruck({ ...newTruck, brand: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Modelo *</label>
                                <input
                                    required
                                    type="text"
                                    placeholder='Ex: R450'
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newTruck.model}
                                    onChange={e => setNewTruck({ ...newTruck, model: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Capacidade (kg)</label>
                                <input
                                    type="number"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newTruck.capacity_kg}
                                    onChange={e => setNewTruck({ ...newTruck, capacity_kg: parseFloat(e.target.value) })}
                                />
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                >
                                    Salvar Veículo
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
