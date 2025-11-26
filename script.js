const apple = "Apple";
const banana = "Banana";

// Basic Array  (Flat Array) = vedier som er flere ulike datatyper
const fruits = ["Apple", "Banana", "Orange", "Peach"];
console.log(fruits);
console.log(fruits[1]);

const prices = [10, 20, 30, 40];
console.log(prices);
console.log(prices[3]);

const avalible = [true, false];
console.log(avalible);
console.log(avalible[0]);

console.log(fruits[1] + " for sale " + prices[3] + " kr " + " Avalible? " +  avalible[0]);

const h1 = document.querySelector("h1");
h1.textContent = fruits[3] + " for sale " + prices[1] + " kr " + " Avalible? " +  avalible[1];

const sale = ["Apple", "Banana", "Orange", "Peach", 10, 20, 30, 40, true, false];
console.log(sale[1], sale[5], sale[8]);


// Array of Objects
const fruitBowl = [
    {name: "Apple", price: 10, avalible: true, quantity: 50},
    {name: "Banana", price: 20, avalible: false, quantity: null},
    {name: "Orange", Price: 30, avalible: true, quantity: 100},
    {name: "Peach", price: null,avalible: false,  quantity: null},
    {name: "Pear", price: null, avalible: false, quantity: null}
];
console.log(fruitBowl);
console.log(fruitBowl[1]);
console.log(fruitBowl[1].name, fruitBowl[1].price, fruitBowl[1].avalible, fruitBowl[1].quantity);

const appleData = fruitBowl[0];
console.log(appleData.name, appleData.Price, appleData.avalible, appleData.quantity);


// Object with Arrays 
const fruitGarden = {
   name: [" Appple ", " Banana ", " Orange ", " Peach ", " Pear ", undefined],
   price: [10, 20, 30, 40, 50, null],
   avalible: [true, false],
   quantity: [25, 50, 75, 100, null]
};
console.log(fruitGarden);
console.log(fruitGarden.name);
console.log(fruitGarden.name[3], fruitGarden.price[3]);