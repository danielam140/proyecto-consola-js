const historial = [];

function pedirNumero(msg) {
  const v = prompt(msg);
  if (v === null) return null;

  const n = parseFloat(v.trim().replace(",", "."));
  if (Number.isNaN(n)) {
    alert("Pon un número válido.");
    return pedirNumero(msg);
  }
  return n;
}

function operar(op, a, b) {
  if (op === "4" && b === 0) return "No se puede dividir por cero.";
  if (op === "1") return a + b;
  if (op === "2") return a - b;
  if (op === "3") return a * b;
  if (op === "4") return a / b;
  return null;
}

function iniciar() {
  while (true) {
    const op = prompt(
      "Menú\n\n1) Sumar\n2) Restar\n3) Multiplicar\n4) Dividir\n5) Historial\n6) Salir"
    );

    if (op === null || op === "6") {
      console.log("Listo, chao.");
      break;
    }

    if (op === "5") {
      if (historial.length === 0) {
        console.log("No hay nada aún.");
      } else {
        for (let i = 0; i < historial.length; i++) {
          const h = historial[i];
          console.log(`${i + 1}. ${h.tipo}: ${h.a} y ${h.b} = ${h.r}`);
        }
      }
      continue;
    }

    if (!["1", "2", "3", "4"].includes(op)) {
      alert("Opción no válida.");
      continue;
    }

    const a = pedirNumero("Primer número:");
    if (a === null) continue;

    const b = pedirNumero("Segundo número:");
    if (b === null) continue;

    const r = operar(op, a, b);
    const tipo =
      op === "1"
        ? "Suma"
        : op === "2"
        ? "Resta"
        : op === "3"
        ? "Multiplicación"
        : "División";

    console.log("Resultado:", r);
    historial.push({ tipo, a, b, r });
  }
}

iniciar();
