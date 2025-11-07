// la somme de deux nombres
function sum(a, b) {
  return a + b;
}

console.log(sum(4, 9));

//compter les nombres de charactere dans un mot

function count(str) {
  return str.length;
}

console.log(count("hdeflfmem"));

//trouver si une somme est true ou false

function boolean(a, b) {
  return a + b < 100;
  read(true);
}

console.log(boolean(99, 2));

// ajouter une un nombre dans un tableau donnee
const array = [10, 30, 40];
array.push(100);
console.log(array);

//reverser une chaine de caractere
function reverse(str) {
  return str.split().reverse("").join();
}

console.log(reverse("gomycode"));

//pour calculer la somme d un tableau

function array([x, y, z]) {
  let sum = 0;
  return (sum = sum + (x + y + z));
}

console.log(array([5, 3, 5]));

function factorial(n) {
  let x = 1;
  for (let i = 2; i <= n; i++) x *= i;
  return x;
}

// trouver un nombre premier dans un tableau donnee
function nbr_premier(n) {
  let x = 2;
  for (let i = 2; i <= n; i++) x /= i;

  return x;
}

console.log(nbr_premier(30));

// trouver le minimum et le maxmum d un tableau
const nums = [1, 2, 3, 4, 5, 9, 7, 8];
console.log(Math.max(...nums));
console.log(Math.min(...nums));

//somme des elements d un tableau

const nombres = [1, 2, 3, 4, 5];

const somme = nombres.reduce(function (accumulateur, valeurCourante) {
  return accumulateur + valeurCourante;
}, 0); // Le 0 est la valeur initiale de l'accumulateur

console.log(somme); // Résultat : 15 */

// selectioner les elements d un tableau

const nombres = [1, 5, 8, 12, 130, 44];
const nombresFiltrés = nombres.filter((nombre) => nombre >= 10);
console.log(nombre);
