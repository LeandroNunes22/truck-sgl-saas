import FreightCalculator from './components/FreightCalculator'
import { Truck } from 'lucide-react'

function App() {
    return (
        <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
            <header className="bg-slate-900 text-white p-4 shadow-lg">
                <div className="max-w-6xl mx-auto flex items-center gap-3">
                    <Truck className="h-8 w-8 text-blue-500" />
                    <h1 className="text-2xl font-bold tracking-tight">TMS - Sistema de Gestão Logística</h1>
                </div>
            </header>

            <main className="p-4 md:p-8">
                <FreightCalculator />
            </main>

            <footer className="mt-12 p-6 text-center text-slate-500 text-sm">
                <p>&copy; 2024 Logística Pro. Todos os direitos reservados.</p>
            </footer>
        </div>
    )
}

export default App
