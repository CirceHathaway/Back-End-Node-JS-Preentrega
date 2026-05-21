const [, , method, endpoint, ...args] = process.argv;

const BASE_URL = "https://fakestoreapi.com";

if (!method || !endpoint) {
  console.error("Error: Faltan comandos. Ejemplo: npm run start GET products");
  process.exit(1);
}

switch (method.toUpperCase()) {
  case "GET":
    fetch(`${BASE_URL}/${endpoint}`)
      .then((response) => response.json())
      .then((data) => {
        console.log("=== Resultados del GET ===");
        console.log(data);
      })
      .catch((error) => console.error("Error en GET:", error));
    break;

  case "POST":
    const [title, price, category] = args;

    if (!title || !price || !category) {
      console.error("Error: Faltan datos para el POST. Ejemplo: npm run start POST products T-Shirt 300 remeras");
      break;
    }

    const product = { 
      title: title, 
      price: parseFloat(price), 
      category: category 
    };

    fetch(`${BASE_URL}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("=== Producto Creado ===");
        console.log(data);
      })
      .catch((error) => console.error("Error en POST:", error));
    break;

  case "DELETE":
    fetch(`${BASE_URL}/${endpoint}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("=== Producto Eliminado ===");
        console.log(data);
      })
      .catch((error) => console.error("Error en DELETE:", error));
    break;

  default:
    console.log(`Método no reconocido: ${method}`);
    break;
}