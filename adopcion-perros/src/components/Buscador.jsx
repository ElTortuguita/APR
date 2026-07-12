function Buscador({
    busqueda,
    setBusqueda,
    orden,
    setOrden
}) {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-secondary text-white">
                Buscar y ordenar perros
            </div>

            <div className="card-body">
                <div className="row">
                    <div className="col-md-8 mb-3 mb-md-0">
                        <label className="form-label">
                            Buscar por nombre o raza
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ejemplo: Tobi o Pastor Alemán"
                            value={busqueda}
                            onChange={(evento) =>
                                setBusqueda(evento.target.value)
                            }
                        />
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">
                            Ordenar registros
                        </label>

                        <select
                            className="form-select"
                            value={orden}
                            onChange={(evento) =>
                                setOrden(evento.target.value)
                            }
                        >
                            <option value="nombreAsc">
                                Nombre A-Z
                            </option>

                            <option value="nombreDesc">
                                Nombre Z-A
                            </option>

                            <option value="edadAsc">
                                Menor edad
                            </option>

                            <option value="edadDesc">
                                Mayor edad
                            </option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Buscador;