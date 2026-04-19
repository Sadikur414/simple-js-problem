// problem-1 : Write a function to convert temperature from Celsius to Fahrenheit.
function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}
console.log(celsiusToFahrenheit(25));

// problem - 2 : You are given an array of numbers.Count how many times the a number is repeated in the array.sample - input: numbers = [5, 6, 11, 12, 98, 5]

const numbers = [5, 6, 11, 12, 98, 5];
function countAmount(numbers, find) {
    let count = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] === find) {
            count++;
        }
    }

    return count;
}
console.log(countAmount(numbers, 5));
console.log(countAmount(numbers, 25));

//problem-3 : Write a function to count the number of vowels in a string.
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}
console.log(countVowels("Sagor"));

// problem-4 : Write a function to find the longest word in a given string.
// sample-input: I am learning Programming to become a programmer
// sample-output: Programming

function longestWord(str) {
    let words = str.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}
let input = "I am learning Programming to become a programmer";

console.log(longestWord(input));

// Task-5: Generate a random number between 10 to 20.
function randomNumber() {
    return Math.floor(Math.random() * 11) + 10;
}
console.log(randomNumber());

// Task -6:
// Find the lowest number in the array below.
// const heights2 = [167, 190, 120, 165, 137];

function findLowest(numbers) {
    let lowest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < lowest) {
            lowest = numbers[i];
        }
    }

    return lowest;
}
const heights2 = [167, 190, 120, 165, 137];

console.log(findLowest(heights2));

// Task -7:
// Find the friend with the smallest name.
// const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
function smallestName(names) {
    let smallest = names[0];

    for (let i = 1; i < names.length; i++) {
        if (names[i].length < smallest.length) {
            smallest = names[i];
        }
    }

    return smallest;
}
const names = ['rahim', 'robin', 'rafi', 'sad', 'sagor'];

console.log(smallestName(names));

// Task-8:
// Your task is to calculate the total budget required to buy electronics:
// laptop = 35000 tk
// tablet = 15000 tk
// mobile = 20000 tk
// Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets,
// and mobile and returns the total money required.
function calculateElectronicsBudget(laptop, tablet, mobile) {
    const laptopPrice = 35000;
    const tabletPrice = 15000;
    const mobilePrice = 20000;

    const total =
        (laptop * laptopPrice) +
        (tablet * tabletPrice) +
        (mobile * mobilePrice);

    return total;
}

console.log(calculateElectronicsBudget(1, 1, 1));
console.log(calculateElectronicsBudget(2, 1, 3));


// Task - 9:
// You are given an array of phone objects, each containing information about the model, brand, and price.
// Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and
// returns the average price of phone.
//     Input

// const phones = [
//     { model: "PhoneA", brand: "Iphone", price: 95000 },
//     { model: "PhoneB", brand: "Samsung", price: 40000 },
//     { model: "PhoneC", brand: "Oppo", price: 26000 },
//     { model: "PhoneD", brand: "Nokia", price: 35000 },
//     { model: "PhoneE", brand: "Iphone", price: 105000 },
//     { model: "PhoneF", brand: "HTC", price: 48000 },
// ];

function findAveragePhonePrice(phones) {
    let sum = 0;

    for (let i = 0; i < phones.length; i++) {
        sum += phones[i].price;
    }

    const average = sum / phones.length;

    return average;
}
const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 },
];

console.log(findAveragePhonePrice(phones));

// Task - 10: (Hard)
// For each employee their current salary is calculated by multiplying yearly increment with experience then
// adding the result to the starting salary.Now calculate is the total salary has to be provided by the company
//     in a month.
// const employees = [

//     { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
//     { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
//     { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
//     { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
// ];

function totalMonthlySalary(employees) {
    let total = 0;

    for (let i = 0; i < employees.length; i++) {
        const emp = employees[i];

        const salary =
            emp.starting + (emp.experience * emp.increment);

        total += salary;
    }

    return total;
}
const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

console.log(totalMonthlySalary(employees));