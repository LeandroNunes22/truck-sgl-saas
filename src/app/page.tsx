
import React from 'react';
import Link from 'next/link';
import { ChevronRight, Check, Truck, Shield, Clock } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

            {/* Navbar */}
            <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <Truck className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                                TruckFlow
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8">
                            <a href="#features" className="text-slate-600 hover:text-blue-600 transition">Funcionalidades</a>
                            <a href="#pricing" className="text-slate-600 hover:text-blue-600 transition">Preços</a>
                            <a href="#about" className="text-slate-600 hover:text-blue-600 transition">Sobre</a>
                        </div>
                        <div>
                            <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-blue-600/20 flex items-center gap-2">
                                Acessar Sistema <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-3xl opacity-50"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8 animate-fade-in-up">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Novo sistema de gestão logística 2.0
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
                        Gestão de Frotas <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                            Simples e Inteligente
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10">
                        Calcule fretes, gerencie veículos e acompanhe o faturamento da sua transportadora em uma única plataforma.
                    </p>

                    <div className="flex justify-center gap-4">
                        <Link href="/dashboard" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-600/20 transition transform hover:-translate-y-1">
                            Começar Agora Grátis
                        </Link>
                        <a href="#pricing" className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-lg transition">
                            Ver Planos
                        </a>
                    </div>

                    {/* Stats Preview */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-slate-200 pt-10">
                        <div>
                            <p className="text-4xl font-bold text-slate-900">+500</p>
                            <p className="text-slate-500">Caminhões Gerenciados</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-slate-900">R$ 25M</p>
                            <p className="text-slate-500">Fretes Calculados</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-slate-900">98%</p>
                            <p className="text-slate-500">Satisfação dos Clientes</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div id="features" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Tudo que você precisa</h2>
                        <p className="mt-4 text-slate-600">Ferramentas essenciais para pequenas e médias transportadoras.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Truck,
                                title: "Gestão de Frota",
                                desc: "Cadastre seus veículos, controle manutenções e tenha acesso rápido aos dados da frota."
                            },
                            {
                                icon: Shield,
                                title: "Orçamentos Seguros",
                                desc: "Gere orçamentos em PDF com margem de lucro oculta e envie direto para o cliente."
                            },
                            {
                                icon: Clock,
                                title: "Histórico Completo",
                                desc: "Acesse rapidamente orçamentos passados e duplique cotações em segundos."
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition group">
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-blue-600 transition duration-300">
                                    <feature.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pricing Section */}
            <div id="pricing" className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Planos Flexíveis</h2>
                        <p className="mt-4 text-slate-600">Escolha o melhor plano para o tamanho da sua frota.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Starter */}
                        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition relative">
                            <h3 className="text-lg font-semibold text-slate-900">Starter</h3>
                            <p className="text-slate-500 text-sm mt-2">Para autônomos</p>
                            <div className="my-6">
                                <span className="text-4xl font-bold text-slate-900">R$ 0</span>
                                <span className="text-slate-500">/mês</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Até 2 Veículos
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Histórico Básico
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Calculadora de Frete
                                </li>
                            </ul>
                            <Link href="/dashboard" className="block w-full text-center py-3 border border-slate-200 rounded-xl font-medium text-slate-700 hover:border-slate-400 transition">
                                Começar Grátis
                            </Link>
                        </div>

                        {/* Pro */}
                        <div className="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-xl relative scale-105 z-10">
                            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">
                                POPULAR
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900">Pro</h3>
                            <p className="text-slate-500 text-sm mt-2">Pequenas Transportadoras</p>
                            <div className="my-6">
                                <span className="text-4xl font-bold text-slate-900">R$ 89</span>
                                <span className="text-slate-500">/mês</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-blue-600" /> Até 10 Veículos
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-blue-600" /> Histórico Ilimitado
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-blue-600" /> Gestão de Clientes
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-blue-600" /> Exportação PDF (Sem Marca)
                                </li>
                            </ul>
                            <Link href="/dashboard" className="block w-full text-center py-3 bg-blue-600 rounded-xl font-medium text-white hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
                                Assinar Agora
                            </Link>
                        </div>

                        {/* Enterprise */}
                        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition">
                            <h3 className="text-lg font-semibold text-slate-900">Empresarial</h3>
                            <p className="text-slate-500 text-sm mt-2">Grandes Frotas</p>
                            <div className="my-6">
                                <span className="text-4xl font-bold text-slate-900">R$ 299</span>
                                <span className="text-slate-500">/mês</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Veículos Ilimitados
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Múltiplos Usuários
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> API de Integração
                                </li>
                                <li className="flex items-center gap-3 text-slate-600 text-sm">
                                    <Check className="h-5 w-5 text-green-500" /> Suporte 24/7
                                </li>
                            </ul>
                            <Link href="/dashboard" className="block w-full text-center py-3 border border-slate-200 rounded-xl font-medium text-slate-700 hover:border-slate-400 transition">
                                Falar com Vendas
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} TruckFlow. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
}
