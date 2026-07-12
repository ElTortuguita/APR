import { useEffect, useState } from "react";

function FormularioPerro({
    guardarPerro,
    perroEditando,
    cancelarEdicion
}) {
    const [nombre, setNombre] = useState("");
    const [raza, setRaza] = useState("");
    const [edad, setEdad] = useState("");
    const [peso, setPeso] = useState("");
    const [estadoSalud, setEstadoSalud] = useState("Sano");
    const [estadoAdopcion, setEstadoAdopcion] =
        useState("Disponible");

    useEffect(() => {
        if (perroEditando !== null) {
            setNombre(perroEditando.nombre);
            setRaza(perroEditando.raza);
            setEdad(perroEditando.edad);
            setPeso(perroEditando.peso);
            setEstadoSalud(perroEditando.estadoSalud);
            setEstadoAdopcion(perroEditando.estadoAdopcion);
        } else {
            limpiarFormulario();
        }
    }, [perroEditando]);

    const limpiarFormulario = () => {
        setNombre("");
        setRaza("");
        setEdad("");
        setPeso("");
        setEstadoSalud("Sano");
        setEstadoAdopcion("Disponible");
    };

    const enviarFormulario = (evento) => {
        evento.preventDefault();

        if (
            nombre.trim() === "" ||
            raza.trim() === "" ||
            edad === "" ||
            peso === ""
        ) {
            alert("Todos los campos son obligatorios");
            return;
        }

        if (Number(edad) <= 0) {
            alert("La edad debe ser mayor que 0");
            return;
        }

        if (Number(peso) <= 0) {
            alert("El peso debe ser mayor que 0");
            return;
        }

        const perro = {
            id:
                perroEditando !== null
                    ? perroEditando.id
                    : Date.now(),
            nombre: nombre.trim(),
            raza: raza.trim(),
            edad: Number(edad),
            peso: Number(peso),
            estadoSalud: estadoSalud,
            estadoAdopcion: estadoAdopcion
        };

        guardarPerro(perro);
        limpiarFormulario();
    };

    const cancelar = () => {
        limpiarFormulario();
        cancelarEdicion();
    };

    return (
        <div className="card shadow-sm mb-4">
            <div
                className={
                    perroEditando
                        ? "card-header bg-warning"
                        : "card-header bg-primary text-white"
                }
            >
                {perroEditando
                    ? "Editar Perro"
                    : "Registrar Perro"}
            </div>

            <div className="card-body">
                <form onSubmit={enviarFormulario}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Nombre
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={nombre}
                                onChange={(evento) =>
                                    setNombre(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Raza
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={raza}
                                onChange={(evento) =>
                                    setRaza(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Edad
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                value={edad}
                                onChange={(evento) =>
                                    setEdad(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Peso (kg)
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                value={peso}
                                onChange={(evento) =>
                                    setPeso(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Estado de Salud
                            </label>

                            <select
                                className="form-select"
                                value={estadoSalud}
                                onChange={(evento) =>
                                    setEstadoSalud(
                                        evento.target.value
                                    )
                                }
                            >
                                <option>Sano</option>
                                <option>En tratamiento</option>
                                <option>Vacunado</option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Estado de Adopción
                            </label>

                            <select
                                className="form-select"
                                value={estadoAdopcion}
                                onChange={(evento) =>
                                    setEstadoAdopcion(
                                        evento.target.value
                                    )
                                }
                            >
                                <option>Disponible</option>
                                <option>Reservado</option>
                                <option>Adoptado</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={
                            perroEditando
                                ? "btn btn-warning me-2"
                                : "btn btn-success"
                        }
                    >
                        {perroEditando
                            ? "Actualizar Perro"
                            : "Guardar Perro"}
                    </button>

                    {perroEditando && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={cancelar}
                        >
                            Cancelar
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default FormularioPerro;