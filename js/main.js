const saludoInicial = "¡Hola! Bienvenido/a al Simulador de Maratón de Series y Anime.";
alert(saludoInicial);

const nombreUsuario = prompt("Ingresá tu nombre:");

let resumenConAmigos = "";
let resumenSola = "";
let opcionElegida = "";

do {
    opcionElegida = prompt(
        "Hola" + " " + nombreUsuario + ", elegí una categoría para registrar:\n" +
        "1 - Series o animes que mirás con un amigo/a\n" +
        "2 - Series o animes que mirás sola\n" +
        "3 - Finalizar y ver resumen total"
    );

    if (opcionElegida === "1") {
        const nombreAmigo = prompt("¿Con qué amigo/a vas a mirar?");
        const serieCompartida = prompt("¿Qué serie o anime miran juntos con" + " " + nombreAmigo + "?");
        let metaCapitulos = parseInt(prompt("¿Cuántos capítulos tienen como meta ver juntos?"));

        while (metaCapitulos <= 0) {
            metaCapitulos = parseInt(prompt("La meta tiene que ser mayor a 0. ¿Cuántos capítulos quieren ver?"));
        }

        let diasEncuentro = parseInt(prompt("¿Cuántos días de la semana se juntan a mirar" + " " + serieCompartida + "?"));

        while (diasEncuentro <= 0) {
            diasEncuentro = parseInt(prompt("Tenés que elegir al menos 1 día. ¿Cuántos días se juntan?"));
        }

        let capitulosVistosAmigo = 0;

        console.log("CATEGORÍA: EN COMPAÑÍA CON" + " " + nombreAmigo.toUpperCase() + " ");
        for (let dia = 1; dia <= diasEncuentro; dia++) {
            let capitulosHoy = parseInt(prompt("Encuentro" + " " + dia + " " + "de" + " " + diasEncuentro + " " + "con" + " " + nombreAmigo + ": ¿Cuántos capítulos vieron?"));

            if (capitulosHoy <= 0) {
                console.log("Encuentro" + " " + dia + ": No sumaron capítulos.");
            } else if (capitulosHoy >= 5) {
                capitulosVistosAmigo = capitulosVistosAmigo + capitulosHoy;
                console.log("Encuentro" + " " + dia + ": ¡Tremenda maratón! Vieron" + " " + capitulosHoy + " " + "capítulos.");
            } else {
                capitulosVistosAmigo = capitulosVistosAmigo + capitulosHoy;
                console.log("Encuentro" + " " + dia + ": Vieron" + " " + capitulosHoy + " " + "capítulos.");
            }
        }

        if (capitulosVistosAmigo > metaCapitulos) {
            let extra = capitulosVistosAmigo - metaCapitulos;
            resumenConAmigos = resumenConAmigos + "- Con" + " " + nombreAmigo + ":" + " " + serieCompartida + " " + "(" + capitulosVistosAmigo + "/" + metaCapitulos + " " + "caps - ¡Superaste la meta por" + " " + extra + "!).\n";
        } else if (capitulosVistosAmigo === metaCapitulos) {
            resumenConAmigos = resumenConAmigos + "- Con" + " " + nombreAmigo + ":" + " " + serieCompartida + " " + "(" + capitulosVistosAmigo + "/" + metaCapitulos + " " + "caps - ¡Cumpliste la meta justo!).\n";
        } else {
            let faltantes = metaCapitulos - capitulosVistosAmigo;
            resumenConAmigos = resumenConAmigos + "- Con" + " " + nombreAmigo + ":" + " " + serieCompartida + " " + "(" + capitulosVistosAmigo + "/" + metaCapitulos + " " + "caps - No cumpliste la meta, faltaron" + " " + faltantes + ").\n";
        }

        alert("¡Listo! Ya quedó registrada la maratón de" + " " + serieCompartida + " " + "con" + " " + nombreAmigo + ".");

    } else if (opcionElegida === "2") {
        const serieSola = prompt("¿Qué serie o anime estás mirando sola?");
        let metaSola = parseInt(prompt("¿Cuántos capítulos tenés como meta ver de" + " " + serieSola + "?"));

        while (metaSola <= 0) {
            metaSola = parseInt(prompt("La meta tiene que ser mayor a 0. ¿Cuántos capítulos querés ver?"));
        }

        let diasSola = parseInt(prompt("¿Cuántos días de la semana miraste" + " " + serieSola + "?"));

        while (diasSola <= 0) {
            diasSola = parseInt(prompt("Tenés que elegir al menos 1 día. ¿Cuántos días miraste?"));
        }

        let capitulosVistosSola = 0;

        console.log("CATEGORÍA: MIRANDO SOLA (" + serieSola.toUpperCase() + ")");
        for (let dia = 1; dia <= diasSola; dia++) {
            let capitulosHoy = parseInt(prompt("Día" + " " + dia + " " + "de" + " " + diasSola + " " + "mirando" + " " + serieSola + ": ¿Cuántos capítulos viste hoy?"));

            if (capitulosHoy <= 0) {
                console.log("Día" + " " + dia + ": Hoy descansaste.");
            } else if (capitulosHoy >= 5) {
                capitulosVistosSola = capitulosVistosSola + capitulosHoy;
                console.log("Día" + " " + dia + ": ¡Maratón en solitario! Viste" + " " + capitulosHoy + " " + "capítulos.");
            } else {
                capitulosVistosSola = capitulosVistosSola + capitulosHoy;
                console.log("Día" + " " + dia + ": Viste" + " " + capitulosHoy + " " + "capítulos.");
            }
        }

        if (capitulosVistosSola > metaSola) {
            let extra = capitulosVistosSola - metaSola;
            resumenSola = resumenSola + "- Sola:" + " " + serieSola + " " + "(" + capitulosVistosSola + "/" + metaSola + " " + "caps - ¡Superaste la meta por" + " " + extra + "!).\n";
        } else if (capitulosVistosSola === metaSola) {
            resumenSola = resumenSola + "- Sola:" + " " + serieSola + " " + "(" + capitulosVistosSola + "/" + metaSola + " " + "caps - ¡Cumpliste la meta justo!).\n";
        } else {
            let faltantes = metaSola - capitulosVistosSola;
            resumenSola = resumenSola + "- Sola:" + " " + serieSola + " " + "(" + capitulosVistosSola + "/" + metaSola + " " + "caps - No cumpliste la meta, faltaron" + " " + faltantes + ").\n";
        }

        alert("¡Genial! Ya quedó registrada tu maratón individual de" + " " + serieSola + ".");

    } else if (opcionElegida === "3") {
        alert("Cerrando el registro. ¡Vamos a ver tu resumen completo!");

    } else {
        alert("Opción no válida. Por favor elegí 1, 2 o 3.");
    }

} while (opcionElegida !== "3");

if (resumenConAmigos === "") {
    resumenConAmigos = "No cargaste series en esta categoría.\n";
}

if (resumenSola === "") {
    resumenSola = "No cargaste series en esta categoría.\n";
}

const mensajeFinal = "RESUMEN DE MARATÓN DE" + " " + nombreUsuario.toUpperCase() + "\n\n" +
                     "SERIES CON AMIGOS:\n" + resumenConAmigos + "\n" +
                     "SERIES MIRANDO SOLA:\n" + resumenSola;

console.log(mensajeFinal);
alert(mensajeFinal);