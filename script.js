// 1-masala: 1 dan N gacha bo‘lgan sonlar yig‘indisi
let n1 = parseInt(prompt("1-masala uchun N ni kiriting:"));
let sum1 = 0;

for (let i = 1; i <= n1; i++) {
  sum1 += i;
}

console.log("1 dan " + n1 + " gacha bo‘lgan sonlar yig‘indisi:", sum1);


// 2-masala: 1 dan N gacha bo‘lgan sonlar ko‘paytmasi
let n2 = parseInt(prompt("2-masala uchun N ni kiriting:"));
let product = 1;

for (let i = 1; i <= n2; i++) {
  product *= i;
}

console.log("1 dan " + n2 + " gacha bo'lgan sonlar ko'paytmasi:", product);

let N = Number(prompt("3-masala uchun N ni kiriting: "));
let sum= 0;

for (let i = 1; i < N; i++) {
    sum += i;
}

console.log("Natija:", sum);
