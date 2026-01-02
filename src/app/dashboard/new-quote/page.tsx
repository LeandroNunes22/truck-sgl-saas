
"use client";
import React from 'react';
import FreightCalculator from '@/components/FreightCalculator';

export default function NewQuotePage() {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Novo Frete</h2>
                <p className="text-slate-500">Preencha os dados a para calcular um novo orçamento.</p>
            </div>
            <FreightCalculator />
        </div>
    );
}
