import CardGaleria from './CardGaleria.jsx'
import Formulario from './Formulario.jsx'
import './style/galeria.css'

export default function Galeria () {
    return (
        <>
            <main className="container mt-5 pt-5">
                <h1 className="text-center mb-4">Galería Astronómica</h1>
                <CardGaleria />
                <Formulario />
            </main>
            
        </>
    )
}