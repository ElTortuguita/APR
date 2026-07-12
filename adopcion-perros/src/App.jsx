import { useEffect, useState } from "react";
import FormularioPerro from "./components/FormularioPerro";
import TablaPerros from "./components/TablaPerros";
import Buscador from "./components/Buscador";
import Paginacion from "./components/Paginacion";

function App() {
    const [perros, setPerros] = useState(() => {
        const datosGuardados = localStorage.getItem("perros");

        return datosGuardados
            ? JSON.parse(datosGuardados)
            : [];
    });

    const [perroEditando, setPerroEditando] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [orden, setOrden] = useState("nombreAsc");
    const [paginaActual, setPaginaActual] = useState(1);

    const registrosPorPagina = 5;

    useEffect(() => {
        localStorage.setItem(
            "perros",
            JSON.stringify(perros)
        );
    }, [perros]);

    useEffect(() => {
        setPaginaActual(1);
    }, [busqueda, orden]);

    const guardarPerro = (perro) => {
        if (perroEditando === null) {
            setPerros([...perros, perro]);
        } else {
            const perrosActualizados = perros.map((item) =>
                item.id === perro.id ? perro : item
            );

            setPerros(perrosActualizados);
            setPerroEditando(null);
        }
    };

    const eliminarPerro = (id) => {
        const confirmar = window.confirm(
            "¿Está seguro de eliminar este perro?"
        );

        if (confirmar) {
            const perrosActualizados = perros.filter(
                (perro) => perro.id !== id
            );

            setPerros(perrosActualizados);

            if (
                perroEditando &&
                perroEditando.id === id
            ) {
                setPerroEditando(null);
            }
        }
    };

    const editarPerro = (perro) => {
        setPerroEditando(perro);
        window.scrollTo(0, 0);
    };

    const cancelarEdicion = () => {
        setPerroEditando(null);
    };

    const perrosFiltrados = perros.filter((perro) => {
        const textoBusqueda = busqueda.toLowerCase();

        return (
            perro.nombre
                .toLowerCase()
                .includes(textoBusqueda) ||
            perro.raza
                .toLowerCase()
                .includes(textoBusqueda)
        );
    });

    const perrosOrdenados = [...perrosFiltrados].sort(
        (perroA, perroB) => {
            if (orden === "nombreAsc") {
                return perroA.nombre.localeCompare(
                    perroB.nombre
                );
            }

            if (orden === "nombreDesc") {
                return perroB.nombre.localeCompare(
                    perroA.nombre
                );
            }

            if (orden === "edadAsc") {
                return perroA.edad - perroB.edad;
            }

            if (orden === "edadDesc") {
                return perroB.edad - perroA.edad;
            }

            return 0;
        }
    );

    const indiceUltimoRegistro =
        paginaActual * registrosPorPagina;

    const indicePrimerRegistro =
        indiceUltimoRegistro - registrosPorPagina;

    const perrosPaginaActual = perrosOrdenados.slice(
        indicePrimerRegistro,
        indiceUltimoRegistro
    );

    const totalPaginas = Math.ceil(
        perrosOrdenados.length / registrosPorPagina
    );

    return (
        <div className="container mt-5 mb-5">
            <h1 className="text-center">
                Gestión de Adopción de Perros
            </h1>

            <hr />

            <FormularioPerro
                guardarPerro={guardarPerro}
                perroEditando={perroEditando}
                cancelarEdicion={cancelarEdicion}
            />

            <Buscador
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                orden={orden}
                setOrden={setOrden}
            />

            <TablaPerros
                perros={perrosPaginaActual}
                editarPerro={editarPerro}
                eliminarPerro={eliminarPerro}
            />

            <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                cambiarPagina={setPaginaActual}
            />
        </div>
    );
}

export default App;