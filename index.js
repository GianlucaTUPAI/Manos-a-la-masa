function pizzaOven(pan, proteina, quesos, salsas) {
    return {
        pan: pan,
        proteina: proteina,
        quesos: quesos,
        salsas: salsas
    };
}

    let pizza1 = pizzaOven("estilo Chicago", ["pepperoni", "salchicha"], ["mozzarella"], "tradicional");
        console.log(pizza1);

    let pizza2 = pizzaOven("lanzada a mano", "marinara", ["mozzarella", "feta"], ["champiñones", "aceitunas", "cebollas"]);
        console.log(pizza2);

    let pizza3 = pizzaOven("estilo Nueva York", ["pepperoni", "pimiento"], ["mozzarella", "parmesano"], "picante");
        console.log(pizza3);

    let pizza4 = pizzaOven("estilo Chileno", ["carne molida", "choclo"], ["queso de Mozarella"], "salsa BBQ");
        console.log(pizza4);