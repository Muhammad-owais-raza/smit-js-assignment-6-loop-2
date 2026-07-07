//   Cart ke total products ka sum

const myProducts = [1200, 500, 800];

let sum = 0;

for (let i = 0; i <= 2; i++) {
  sum = sum + myProducts[i];
}

console.log(sum);

// ⭐ Bonus

//  Har product per 3% discount

const products = [1200, 500, 800];

let $um = 0;

for (let i = 0; i <= 2; i++) {
  console.log(products[i] - (products[i] * 3) / 100);
}
