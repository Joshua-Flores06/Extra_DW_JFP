import CardPlaneta from './CardPlaneta.jsx'

import './style/planeta.css'

export default function Planetas () {
    return (
        <>
            <main className="container mt-5 pt-5">
                <h1 className="text-center mb-4">Planetas del Sistema Solar</h1>
                <CardPlaneta />
            </main>
        </>
    )
}