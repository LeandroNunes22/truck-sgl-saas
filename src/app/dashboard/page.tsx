
"use client";
import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Package } from 'lucide-react';

const data = [
    { name: 'Jan', bruto: 4000, liquido: 2400 },
    { name: 'Fev', bruto: 3000, liquido: 1398 },
    { name: 'Mar', bruto: 2000, liquido: 9800 }, // Ops, outlier for effect? Adjusted below
    { name: 'Abr', bruto: 2780, liquido: 1908 },
    { name: 'Mai', bruto: 1890, liquido: 800 },
    { name: 'Jun', bruto: 2390, liquido: 1800 },
    { name: 'Jul', bruto: 3490, liquido: 2300 },
];

// Corrigindo dado outlier para ficar visualmente bonito
const chartData = [
    { name: 'Jan', bruto: 12500, liquido: 8200 },
    { name: 'Fev', bruto: 15000, liquido: 9500 },
    { name: 'Mar', bruto: 18000, liquido: 11000 },
    { name: 'Abr', bruto: 14000, liquido: 8500 },
    { name: 'Mai', bruto: 22000, liquido: 14500 },
    { name: 'Jun', bruto: 25000, liquido: 16000 },
];

export default function DashboardHome() {
    return (
        <div className="space-y-8">

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                        <DollarSign className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Faturamento Bruto</p>
                        <p className="text-2xl font-bold text-slate-800">R$ 106.5k</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                        <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Lucro Líquido</p>
                        <p className="text-2xl font-bold text-slate-800">R$ 67.7k</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
                        <Package className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Fretes Realizados</p>
                        <p className="text-2xl font-bold text-slate-800">42</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                        <TrendingDown className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Custo Combustível</p>
                        <p className="text-2xl font-bold text-slate-800">R$ 38.8k</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Receita Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Evolução Financeira</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorBruto" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorLiquido" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="bruto" stroke="#3b82f6" fillOpacity={1} fill="url(#colorBruto)" name="Faturamento" />
                                <Area type="monotone" dataKey="liquido" stroke="#10b981" fillOpacity={1} fill="url(#colorLiquido)" name="Lucro Líquido" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Quotes (Mock) */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Últimos Fretes</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                                        SP
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-800">Transporte de Soja</p>
                                        <p className="text-xs text-slate-500">São Paulo ➔ Rio de Janeiro</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-slate-800">R$ 1.378,00</p>
                                    <p className="text-xs text-green-600 font-medium">Concluído</p>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-3 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition">
                            Ver Todos
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
