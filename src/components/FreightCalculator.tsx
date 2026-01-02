"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Fuel, DollarSign, ArrowRight, Save, Route, User, CheckCircle } from 'lucide-react';
import { VehicleSelect } from '@/components/forms/VehicleSelect';
import { calculateDistance } from '@/services/maps';
import { supabase } from '@/lib/supabase';
import { jsPDF } from "jspdf";

const orcamentoSchema = z.object({
    caminhao: z.string().min(1, "Selecione o caminhão na lista FIPE"),
    origem: z.string().min(3, "Origem obrigatória"),
    destino: z.string().min(3, "Destino obrigatório"),
    produto: z.string().min(3, "Produto obrigatório"),
    peso: z.number().min(1, "Peso obrigatório (kg)"),
    distancia: z.number().min(1, "Distância deve ser maior que 0"),
    consumoMedio: z.number().min(0.1, "Consumo inválido"),
    precoCombustivel: z.number().min(0.1, "Preço inválido"),
    lucroDesejado: z.number().min(0, "Lucro negativo"),
    clientId: z.string().optional(), // Opcional, mas ideal selecionar
});

type OrcamentoData = z.infer<typeof orcamentoSchema>;

export default function FreightCalculator() {
    const [loadingDist, setLoadingDist] = useState(false);
    const [saving, setSaving] = useState(false);
    const [savedId, setSavedId] = useState<string | null>(null);
    const [total, setTotal] = useState<number | null>(null);
    const [clients, setClients] = useState<{ id: string, name: string }[]>([]);

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<OrcamentoData>({
        resolver: zodResolver(orcamentoSchema),
        defaultValues: {
            consumoMedio: 2.5,
            precoCombustivel: 5.89,
            lucroDesejado: 30,
            distancia: 0,
            caminhao: "",
            produto: "",
            peso: 0,
            clientId: ""
        }
    });

    const values = watch();

    useEffect(() => {
        // Carrega clientes para o dropdown
        const fetchClients = async () => {
            const { data } = await supabase.from('clients').select('id, name');
            if (data) setClients(data);
        };
        fetchClients();
    }, []);

    const handleAutoDistance = async () => {
        if (!values.origem || !values.destino) return alert("Preencha Origem e Destino");
        setLoadingDist(true);
        try {
            const dist = await calculateDistance(values.origem, values.destino);
            setValue('distancia', dist);
        } catch {
            alert("Erro ao calcular distância");
        } finally {
            setLoadingDist(false);
        }
    };

    const onSubmit = (data: OrcamentoData) => {
        const custoDiesel = (data.distancia / data.consumoMedio) * data.precoCombustivel;
        const margem = 1 + (data.lucroDesejado / 100);
        setTotal(custoDiesel * margem);
        setSavedId(null); // Reset save state on recalculation
    };

    const handleSaveQuote = async () => {
        if (total === null) return;
        setSaving(true);
        try {
            const { data, error } = await supabase.from('quotes').insert([{
                client_id: values.clientId || null,
                origin: values.origem,
                destination: values.destino,
                distance_km: values.distancia,
                product: values.produto,
                weight_kg: values.peso,
                vehicle_description: values.caminhao,
                price_diesel: values.precoCombustivel,
                consumption_avg: values.consumoMedio,
                profit_margin: values.lucroDesejado,
                total_price: total
            }]).select();

            if (error) throw error;
            if (data) setSavedId(data[0].id);
            alert("Orçamento salvo com sucesso!");
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar no histórico.");
        } finally {
            setSaving(false);
        }
    };

    const generatePDF = () => {
        if (total === null) return;
        const doc = new jsPDF();

        // Header
        doc.setFontSize(22);
        doc.setTextColor(40, 40, 40);
        doc.text("Orçamento de Frete", 20, 20);
        doc.setLineWidth(0.5);
        doc.line(20, 25, 190, 25);

        // Cliente (se houver)
        let y = 40;
        if (values.clientId) {
            const clientName = clients.find(c => c.id === values.clientId)?.name;
            if (clientName) {
                doc.setFontSize(14);
                doc.text(`Cliente: ${clientName}`, 20, y);
                y += 15;
            }
        }

        // Info
        doc.setFontSize(12);
        doc.setTextColor(60, 60, 60);
        const lineHeight = 10;

        doc.setFont("helvetica", "bold");
        doc.text("Detalhes do Serviço:", 20, y);
        y += lineHeight;

        doc.setFont("helvetica", "normal");
        doc.text(`Origem: ${values.origem}`, 20, y);
        y += lineHeight;
        doc.text(`Destino: ${values.destino}`, 20, y);
        y += lineHeight;
        doc.text(`Distância: ${values.distancia} km`, 20, y);
        y += 15;

        doc.setFont("helvetica", "bold");
        doc.text("Carga e Veículo:", 20, y);
        y += lineHeight;

        doc.setFont("helvetica", "normal");
        doc.text(`Produto: ${values.produto}`, 20, y);
        y += lineHeight;
        doc.text(`Peso: ${values.peso} kg`, 20, y);
        y += lineHeight;
        const caminhaoLimitado = values.caminhao.length > 50 ? values.caminhao.substring(0, 50) + "..." : values.caminhao;
        doc.text(`Veículo: ${caminhaoLimitado}`, 20, y);
        y += 20;

        // Preço
        doc.setFillColor(240, 240, 240);
        doc.rect(20, y - 5, 170, 20, "F");
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.setFont("helvetica", "bold");
        const precoFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        doc.text(`Valor Total: ${precoFormatado}`, 30, y + 8);

        // Footer
        doc.save(`Orcamento_${values.origem}_${values.destino}.pdf`);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna Principal: Formulário */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                    {/* Cliente */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2 flex items-center gap-2">
                            <User className="h-5 w-5 text-blue-600" /> Cliente
                        </h3>
                        <div>
                            <label className="text-sm font-medium text-slate-700">Selecione o Cliente</label>
                            <select {...register('clientId')} className="w-full p-2 border rounded-lg mt-1 bg-white">
                                <option value="">-- Cliente Avulso --</option>
                                {clients.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                    </section>

                    {/* Componente Modular de Veículo */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Veículo e Carga</h3>
                        <div className="mb-4">
                            <VehicleSelect
                                onSelect={(v) => setValue('caminhao', v)}
                                error={errors.caminhao?.message}
                            />
                            <input type="hidden" {...register('caminhao')} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Produto Transportado</label>
                                <input {...register('produto')} placeholder="Ex: Soja, Eletrônicos..." className="w-full p-2 border rounded-lg mt-1" />
                                {errors.produto && <span className="text-red-500 text-xs">{errors.produto.message}</span>}
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Peso Total (kg)</label>
                                <input type="number" {...register('peso', { valueAsNumber: true })} className="w-full p-2 border rounded-lg mt-1" />
                                {errors.peso && <span className="text-red-500 text-xs">{errors.peso.message}</span>}
                            </div>
                        </div>
                    </section>

                    {/* Rota */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2 flex items-center gap-2">
                            <Route className="h-5 w-5 text-blue-600" /> Rota
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">De onde (Origem)</label>
                                <div className="relative mt-1">
                                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <input {...register('origem')} placeholder="São Paulo, SP" className="w-full pl-9 p-2 border rounded-lg" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Para onde (Destino)</label>
                                <div className="relative mt-1">
                                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <input {...register('destino')} placeholder="Curitiba, PR" className="w-full pl-9 p-2 border rounded-lg" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-end gap-3">
                            <div className="flex-1">
                                <label className="text-sm font-medium text-slate-700">Distância (KM)</label>
                                <input type="number" {...register('distancia', { valueAsNumber: true })} className="w-full p-2 border rounded-lg mt-1" />
                            </div>
                            <button type="button" onClick={handleAutoDistance} disabled={loadingDist} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium transition">
                                {loadingDist ? "..." : "Auto Calc"}
                            </button>
                        </div>
                    </section>

                    {/* Custos */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">Custos</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Consumo (km/l)</label>
                                <div className="relative mt-1">
                                    <Fuel className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <input type="number" step="0.1" {...register('consumoMedio', { valueAsNumber: true })} className="w-full pl-9 p-2 border rounded-lg" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Diesel (R$)</label>
                                <input type="number" step="0.01" {...register('precoCombustivel', { valueAsNumber: true })} className="w-full p-2 border rounded-lg mt-1" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Lucro (%)</label>
                                <input type="number" {...register('lucroDesejado', { valueAsNumber: true })} className="w-full p-2 border rounded-lg mt-1" />
                            </div>
                        </div>
                    </section>

                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex justify-center items-center gap-2">
                        Calcular Orçamento <ArrowRight className="h-5 w-5" />
                    </button>
                </form>
            </div>

            {/* Coluna Sidebar: Resultado */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl sticky top-8">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Resumo do Frete</h3>

                    {total !== null ? (
                        <div className="animate-in fade-in zoom-in duration-300">
                            <div className="text-4xl font-black mb-1">
                                R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <p className="text-green-400 text-sm font-medium mb-6">Preço final sugerido</p>

                            <div className="space-y-3 text-sm text-slate-300 border-t border-slate-700 pt-4">
                                <div className="flex justify-between">
                                    <span>Veículo:</span>
                                    <span className="text-white text-right w-1/2 truncate">{values.caminhao || '-'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Distância:</span>
                                    <span className="text-white">{values.distancia} km</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Margem:</span>
                                    <span className="text-green-400">+{values.lucroDesejado}%</span>
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                {!savedId ? (
                                    <button
                                        onClick={handleSaveQuote}
                                        disabled={saving}
                                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition"
                                    >
                                        <Save className="h-5 w-5" /> {saving ? "Emitindo..." : "Emitir Orçamento"}
                                    </button>
                                ) : (
                                    <div className="space-y-3 animate-fade-in">
                                        <div className="p-3 bg-green-900/50 border border-green-500/30 rounded-lg flex items-center justify-center gap-2 text-green-400 font-medium">
                                            <CheckCircle className="h-5 w-5" /> Orçamento Emitido!
                                        </div>
                                        <button onClick={generatePDF} className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition">
                                            <Save className="h-4 w-4" /> Baixar PDF
                                        </button>
                                        <button
                                            onClick={() => { setSavedId(null); setTotal(null); setValue('distancia', 0); }}
                                            className="w-full text-slate-400 hover:text-white text-sm py-2"
                                        >
                                            Novo Cálculo
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            <DollarSign className="h-12 w-12 mx-auto mb-2 opacity-20" />
                            <p>Preencha os dados ao lado para gerar o cálculo.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
