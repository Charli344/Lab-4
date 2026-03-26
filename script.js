class CambiarFondo {
    constructor() {
        this.btnRojo = document.querySelector('.btnRojo');
        this.btnVerde = document.querySelector('.btnVerde');
        this.btnAzul = document.querySelector('.btnAzul');

        this.agregarEventos();
    }

    agregarEventos() {
        this.btnRojo.addEventListener('click', () => {
            this.cambiarColor('red');
        });

        this.btnVerde.addEventListener('click', () => {
            this.cambiarColor('green');
        });

        this.btnAzul.addEventListener('click', () => {
            this.cambiarColor('blue');
        });
    }

    cambiarColor(color) {
        document.body.style.backgroundColor = color;
    }
}

new CambiarFondo();