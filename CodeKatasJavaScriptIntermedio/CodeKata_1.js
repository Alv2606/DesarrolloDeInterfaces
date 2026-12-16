let namedCollection = ["Alvaro", "Alejandro", "David", "Alejandra"];

//console.log(namedCollection);
//console.log(namedCollection[0]);

let enumu = new Set([1, 7, true, "Hola"]);
console.log(enumu);
console.log(enumu.has(true));
console.log(enumu.has(76));

enumu.add("Adios");
console.log(enumu);

let mapeo = new Map([
    ["1", "Alvaro"],
    [2, "Alumno"]
]);
console.log(mapeo);

mapeo.set(1, "Openwebinars");
console.log(mapeo);

console.log(mapeo.get(1));
console.log(mapeo.get("1"));


let objeto = {
    name: "Alvaro",
    surname: "Sierra"
};
console.log(objeto);
console.log(objeto.surname);


let currentDate = new Date();
console.log(currentDate);
let secondDate = new Date();
console.log(secondDate);