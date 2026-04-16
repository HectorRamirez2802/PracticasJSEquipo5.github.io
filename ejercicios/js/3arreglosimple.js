document.addEventListener("DOMContentLoaded", function () {
    // Array que almacena los 12 meses del año
    var meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    // setTimeout le da tiempo al navegador de mostrar el texto del HTML primero
    setTimeout(function () {
        // Se muestra el nombre de cada mes
        alert(meses[0]);
        alert(meses[1]);
        alert(meses[2]);
        alert(meses[3]);
        alert(meses[4]);
        alert(meses[5]);
        alert(meses[6]);
        alert(meses[7]);
        alert(meses[8]);
        alert(meses[9]);
        alert(meses[10]);
        alert(meses[11]);
    }, 100); // 100 milisegundos (0.1 segundos) es suficiente tiempo
});