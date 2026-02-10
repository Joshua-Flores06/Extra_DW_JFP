import AcordeonMisiones from "./AcordeonMisiones"
import TablaMisiones from "./TablaMisiones"
import './style/exploracion.css'

export default function Exploracion () {
    return (
        <>
            <main className="container mt-5 pt-5">
                <h1 className="text-center mb-4">Exploración Espacial</h1>
                <div className="alert alert-info text-center mb-4">¡Nuevo lanzamiento de la misión Artemis programado para 2025!</div>

                <AcordeonMisiones />
                <div className="misiones-futuras mt-5 p-3 rounded">
                    <h3 className="text-center mb-3">Misiones Futuras</h3>
                    <TablaMisiones />
                </div>
            </main>
        </>
    )
}