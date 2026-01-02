
"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Search, Calendar, FileText, X } from 'lucide-react';
import { format } from 'date-fns';

interface Quote {
    id: string;
    created_at: string;
    origin: string;
    destination: string;
    distance_km: number;
    vehicle_description: string;
    product: string;
    weight_kg: number;
    total_price: number;
    profit_margin: number;
    client?: { name: string } | null; // Joined
    client_id?: string;
    price_diesel: number;
    consumption_avg: number;
}

export default function HistoryPage() {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchName, setSearchName] = useState('');
    const [searchDate, setSearchDate] = useState('');
    const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

    useEffect(() => {
        fetchQuotes();
    }, []);

    const fetchQuotes = async () => {
        try {
            setLoading(true);
            let query = supabase
                .from('quotes')
                .select('*, client:clients(name)')
                .order('created_at', { ascending: false });

            const { data, error } = await query;
            if (error) throw error;
            setQuotes(data || []);
        } catch (error) {
            console.error('Erro ao buscar histórico:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredQuotes = quotes.filter(quote => {
        const matchesName = quote.origin.toLowerCase().includes(searchName.toLowerCase()) ||
            quote.destination.toLowerCase().includes(searchName.toLowerCase()) ||
            (quote.product && quote.product.toLowerCase().includes(searchName.toLowerCase())) ||
            (quote.client?.name && quote.client.name.toLowerCase().includes(searchName.toLowerCase()));

        const matchesDate = searchDate ? quote.created_at.startsWith(searchDate) : true;

        return matchesName && matchesDate;
    });

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Histórico de Orçamentos</h2>
                <p className="text-slate-500">Consulte e filtros orçamentos passados.</p>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar por Cidade, Produto ou Cliente..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                    />
                </div>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="date"
                        className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={searchDate}
                        onChange={(e) => setSearchDate(e.target.value)}
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Carregando histórico...</div>
                ) : filteredQuotes.length === 0 ? (
                    <div className="p-12 text-center text-slate-500 flex flex-col items-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <FileText className="h-8 w-8 text-slate-400" />
                        </div>
                        <p>Nenhum orçamento encontrado.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Data</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Rota</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Veículo</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Valor Total</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Ação</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredQuotes.map((q) => (
                                    <tr key={q.id} className="hover:bg-slate-50 transition cursor-pointer" onClick={() => setSelectedQuote(q)}>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {format(new Date(q.created_at), 'dd/MM/yyyy HH:mm')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800">{q.origin} ➔ {q.destination}</p>
                                            <p className="text-xs text-slate-500">{q.distance_km} km • {q.product || 'Geral'}</p>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {q.vehicle_description}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-slate-800">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(q.total_price)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Over</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Details Modal (Read Only) */}
            {selectedQuote && (
                <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
                    <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 overflow-y-auto animate-slide-in-right">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-800">Detalhes do Orçamento</h3>
                            <button
                                onClick={() => setSelectedQuote(null)}
                                className="p-2 hover:bg-slate-100 rounded-full transition"
                            >
                                <X className="h-6 w-6 text-slate-500" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <p className="text-sm text-slate-500">ID do Orçamento</p>
                                <p className="font-mono text-xs text-slate-700">{selectedQuote.id}</p>
                                <p className="text-sm text-slate-500 mt-2">Data de Criação</p>
                                <p className="font-medium text-slate-800">{format(new Date(selectedQuote.created_at), 'dd/MM/yyyy HH:mm')}</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3">Rota & Carga</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-slate-500">Origem</p>
                                        <p className="font-medium">{selectedQuote.origin}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500">Destino</p>
                                        <p className="font-medium">{selectedQuote.destination}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500">Distância</p>
                                        <p className="font-medium">{selectedQuote.distance_km} km</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500">Produto</p>
                                        <p className="font-medium">{selectedQuote.product || '-'}</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3">Detalhes Financeiros</h4>
                                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-slate-600">Custo Combustível</span>
                                        <span className="font-mono">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedQuote.distance_km * selectedQuote.price_diesel / selectedQuote.consumption_avg)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-600">Margem de Lucro ({selectedQuote.profit_margin}%)</span>
                                        <span className="font-mono text-emerald-600">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedQuote.total_price - (selectedQuote.distance_km * selectedQuote.price_diesel / selectedQuote.consumption_avg))}
                                        </span>
                                    </div>
                                    <div className="border-t border-emerald-200 pt-2 flex justify-between font-bold text-lg">
                                        <span className="text-emerald-900">Total</span>
                                        <span className="text-emerald-900">
                                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedQuote.total_price)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3">Veículo</h4>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-100 rounded-lg">
                                        <FileText className="h-5 w-5 text-slate-500" />
                                    </div>
                                    <p className="font-medium">{selectedQuote.vehicle_description}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
