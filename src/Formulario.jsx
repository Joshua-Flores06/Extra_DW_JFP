export default function Formulario () {
    return (
        <>
            <section className="mt-5">
                <div className="container col-md-8">
                    <div className="card contacto-card border-light shadow-lg p-4">
                    <h2 className="text-center text-light mb-4">Contáctanos</h2>
                    <p className="text-center text-secondary mb-4">¿Tienes una duda o te apasiona el universo tanto como a nosotros? Escríbenos y te responderemos pronto.</p>

                    <form>
                        <div className="mb-3">
                        <label for="nombre" className="form-label text-light">Nombre completo</label>
                        <div className="input-group">
                            <input type="text" className="form-control bg-transparent text-light border-secondary" id="nombre" placeholder="Tu nombre" />
                        </div>
                        </div>

                        <div className="mb-3">
                        <label for="correo" className="form-label text-light">Correo electrónico</label>
                        <div className="input-group">
                            <input type="email" className="form-control bg-transparent text-light border-secondary" id="correo" placeholder="nombre@ejemplo.com" />
                        </div>
                        </div>

                        <div className="mb-3">
                        <label for="asunto" className="form-label text-light">Asunto</label>
                        <input type="text" className="form-control bg-transparent text-light border-secondary" id="asunto" placeholder="Ej. Consulta sobre misiones" />
                        </div>

                        <div className="mb-3">
                        <label for="mensaje" className="form-label text-light">Mensaje</label>
                        <textarea className="form-control bg-transparent text-light border-secondary" id="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 fw-bold mt-3">Enviar Mensaje</button>
                    </form>
                    </div>
                </div>
                </section>
        </>
    )
}