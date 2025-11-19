let cantidad = 0;
document.getElementById('uno').addEventListener('click', uno);

function uno() {
    cantidad += 1;
    text();
}

document.getElementById('dos').addEventListener('click', dos);

function dos() {
    cantidad += 2;
    text();
}

document.getElementById('cinco').addEventListener('click', cinco);

function cinco() {
    cantidad += 5;
    text();
}

document.getElementById('diez').addEventListener('click', diez);

function diez() {
    cantidad += 10;
    text();
}

document.getElementById('veinte').addEventListener('click', veinte);

function veinte() {
    cantidad += 20;
    text();
}

document.getElementById('cincuenta').addEventListener('click', cincuenta);

function cincuenta() {
    cantidad += 50;
    text();
}

document.getElementById('cien').addEventListener('click', cien);

function cien() {
    cantidad += 100;
    text();
}

document.getElementById('docientos').addEventListener('click', docientos);

function docientos() {
    cantidad += 200;
    text();
}

document.getElementById('quinientos').addEventListener('click', quinientos);

function quinientos() {
    cantidad += 500;
    text();
}

function text() {
    document.getElementById('cantidad').innerHTML = `$ ${cantidad}`;
}

let ahorro = 0;
function mostrarMovimiento() {
    let aumento = JSON.parse(localStorage.getItem('aumento')) || [];
    let muestra = '';
    let suma = 0;
    aumento.forEach(a => {
        muestra += `
        <article style="border: 1px solid black; box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3); display: flex;">
            <p>${suma}</p>
            <p> ${a.signo} </p>
            <p>${a.cantidad}</p>
        </article>
    `;
        if (a.signo == '+') {
            suma += a.cantidad;
        } else {
            suma -= a.cantidad;
        }
    });
    document.getElementById('area').innerHTML = muestra;
    document.getElementById('saldo').innerHTML = suma;
    ahorro = suma;
}

document.getElementById('entra').addEventListener('click', aumento)

function aumento() {
    if (cantidad === 0) {
        alert('No puedes ahorrar $0 MX')
    } else {
        const signo = '+';
        const movimiento = { signo, cantidad };

        let aumento = JSON.parse(localStorage.getItem('aumento')) || [];
        aumento.push(movimiento);

        localStorage.setItem('aumento', JSON.stringify(aumento));
        cantidad = 0;
        text();
        mostrarMovimiento();
    }
}
document.getElementById('sale').addEventListener('click', decremento)

function decremento() {
    if (cantidad === 0) {
        alert('No puedes retirar $0 MX')
    } else {
        if (ahorro <= 0 || ahorro < cantidad) {
            alert("No cuentas con fondos suficientes para retirar dinero");
            cantidad = 0;
            text();
        } else {
            const signo = '-';
            const movimiento = {signo, cantidad };

            let aumento = JSON.parse(localStorage.getItem('aumento')) || [];
            aumento.push(movimiento);

            localStorage.setItem('aumento', JSON.stringify(aumento));
            cantidad = 0;
            text();
        }
        mostrarMovimiento();
    }
}

document.addEventListener('DOMContentLoaded', mostrarMovimiento);