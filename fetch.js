

// const jsonData = JSON.stringify(person);
//console.log(jsonData)
// const planData = JSON.parse(jsonData);
//console.log(planData);

//fetch

// fetch("url")
//   .then(res => res.json())
//   .then(data => console.log(""));

const person = {
  name: 'Hero alom',
  age: 40,
  friends: ['bd', 'cn','sakib'],
  family: {
    fathername: 'Kolim Uddin',
    mothername: 'Jorina'
  }
};

const keys = Object.keys(person);
const values = Object.values(person);
//console.log(values);

const products = [
  { name: 'redmi', brand: 'xiaomi', price: 16000, color: 'black' },
  { name: 'sam', brand: 'samsung', price: 17000, color: 'white' },
  { name: 'apple1', brand: 'apple', price: 19000, color: 'gold' },
  { name: 'apple2', brand: 'apple', price: 20000, color: 'gold' },
  { name: 'redmi2', brand: 'xiami', price: 21000, color: 'black' }
];

const newData = {
  name: 'Walton', brand: "Walton", price: 3000, color: "gray"
};

const newArray = [...products, newData];
//console.log(newArray);

const remainingProducts = products.filter(p => p.brand !== "xiaomi");
//console.log(remainingProducts);

const newArray2 = [...remainingProducts, newData];
//console.log(newArray2);



