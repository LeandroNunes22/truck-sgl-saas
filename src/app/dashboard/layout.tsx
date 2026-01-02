
"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Truck,
    History,
    PlusCircle,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const pathname = usePathname();

    const menuItems = [
        { name: "Visão Geral", icon: LayoutDashboard, href: "/dashboard" },
        { name: "Novo Frete", icon: PlusCircle, href: "/dashboard/new-quote" },
        { name: "Clientes", icon: Users, href: "/dashboard/clients" },
        { name: "Veículos", icon: Truck, href: "/dashboard/trucks" },
        { name: "Histórico", icon: History, href: "/dashboard/history" },
    ];

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">

            {/* Mobile Menu Button */}
            <button
                className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-md"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
                {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Sidebar */}
            <aside className={cn(
                "fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 transition-transform duration-300 transform lg:transform-none flex flex-col",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-slate-800">
                    <Truck className="h-6 w-6 text-blue-500 mr-2" />
                    <span className="text-xl font-bold text-white">TruckFlow</span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 espacio-y-2">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 mb-1",
                                    isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
                                        : "hover:bg-slate-800 hover:text-white"
                                )}
                            >
                                <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                                <span className="font-medium text-sm">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* User / Logout */}
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/50">
                        <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
                            AD
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">Admin User</p>
                            <p className="text-xs text-slate-500 truncate">admin@truckflow.com</p>
                        </div>
                        <LogOut className="h-4 w-4 text-slate-500 hover:text-red-400 cursor-pointer transition" />
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 lg:px-12">
                    <h1 className="text-xl font-semibold text-slate-800 capitalize">
                        {menuItems.find(i => i.href === pathname)?.name || "Dashboard"}
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-slate-400">v1.0.0</span>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-auto p-4 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
