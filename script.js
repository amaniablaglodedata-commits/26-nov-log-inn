const apple = "Apple";
const banana = "Banana";

// Basic Array  (Flat Array) = vedier som er ulike datatyper
const fruits = ["Apple", "Banana", "Orange", "Peach"];
console.log(fruits);
console.log(fruits[1]);

const Prices = [10, 20, 30, 40];
console.log(prices);
console.log(prices[3]);

const avalible = [true, false];
console.log(avalible);
console.log(avalible[0]);

console.log(fruits[1] + " for sale " + prices[3] + " kr " + " Avalible? " +  avalible[0]);

const h1 = document.querySelector("h1");
h1.textContent = fruits[1] + " for sale " + prices[3] + " kr " + " Avalible? " +  avalible[0];


const sale = ["Kiwi", 5, true];