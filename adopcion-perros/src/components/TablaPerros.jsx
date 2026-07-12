function TablaPerros({
    perros,
    editarPerro,
    eliminarPerro
}) {
    return (
        <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
                Lista de Perros
            </div>

            <div className="card-body">
                {perros.length === 0 ? (
                    <div className="alert alert-info mb-0">
                        No hay perros registrados.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped table-hover">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Raza</th>
                                    <th>Edad</th>
                                    <th>Peso</th>
                                    <th>Salud</th>
                                    <th>Adopción</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {perros.map((perro) => (
                                    <tr
                                        key={perro.id}
                                        className={
                                            perro.estadoSalud ===
                                            "En tratamiento"
                                                ? "table-warning"
                                                : ""
                                        }
                                    >
                                        <td>{perro.nombre}</td>

                                        <td>{perro.raza}</td>

                                        <td>
                                            {perro.edad} años
                                        </td>

                                        <td>
                                            {perro.peso} kg
                                        </td>

                                        <td>
                                            {perro.estadoSalud ===
                                            "En tratamiento" ? (
                                                <span className="badge bg-warning text-dark">
                                                    En tratamiento
                                                </span>
                                            ) : (
                                                perro.estadoSalud
                                            )}
                                        </td>

                                        <td>
                                            {
                                                perro.estadoAdopcion
                                            }
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    editarPerro(
                                                        perro
                                                    )
                                                }
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    eliminarPerro(
                                                        perro.id
                                                    )
                                                }
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TablaPerros;