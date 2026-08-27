

// 1. Create a variable city and store your city name.
let city = "Karachi";
console.log(city);

// 2. Create a variable country and store your country name.
let country = "Pakistan";
console.log(country);

// 3. Create firstName and lastName, then display the full name.
let firstName = "hiba";
let lastName = "basier";
console.log(firstName + " " + lastName);

// 4. Create a variable marks and assign any number.
let marks = 85;
console.log(marks);

// 5. Declare a variable without assigning a value and print it.
let unassigned;
console.log(unassigned);

// 6. Create a constant DAYS_IN_WEEK with the value 7.
const DAYS_IN_WEEK = 7;
console.log(DAYS_IN_WEEK);

// 7. Swap the values of two variables.
let a = 10;
let b = 20;

let temp = a;
a = b;
b = temp;

console.log("After swapping:", a, b);

// 8. Create three variables and display them in one console.log().
let name = "Ali";
let age = 20;
let grade = "A";

console.log(name, age, grade);

// 9. Find the data type of a variable using typeof.
console.log(typeof marks);

// 10. Create a string containing your favorite color.
let favoriteColor = "Blue";
console.log(favoriteColor);

// 11. Create a number representing your height.
let height = 170;
console.log(height);

// 12. Create a boolean variable named isMarried.
let isMarried = false;
console.log(isMarried);

// 13. Create a variable with your name and age.
let personName = "Ali";
let personAge = 20;

console.log(personName, personAge);

// 14. Print the data type of each variable.
console.log(typeof city);
console.log(typeof country);
console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof marks);
console.log(typeof unassigned);
console.log(typeof DAYS_IN_WEEK);
console.log(typeof favoriteColor);
console.log(typeof height);
console.log(typeof isMarried);
console.log(typeof personName);
console.log(typeof personAge);


/

// 15. Add 25 and 15.
console.log(25 + 15);

// 16. Subtract 80 from 100.
console.log(100 - 80);

// 17. Multiply 12 by 5.
console.log(12 * 5);

// 18. Divide 72 by 8.
console.log(72 / 8);

// 19. Find the remainder of 20 % 3.
console.log(20 % 3);

// 20. Increase a variable by 1 using ++.
let number1 = 10;
number1++;
console.log(number1);

// 21. Decrease a variable by 1 using --.
let number2 = 10;
number2--;
console.log(number2);

// 22. Calculate 5 ** 3.
console.log(5 ** 3);

// 23. Use += to add 10 to a variable.
let number3 = 20;
number3 += 10;
console.log(number3);

// 24. Use *= to multiply a variable by 4.
let number4 = 5;
number4 *= 4;
console.log(number4);




// 25. Check whether 50 == "50".
console.log(50 == "50");

// 26. Check whether 50 === "50".
console.log(50 === "50");

// 27. Compare if 25 > 18.
console.log(25 > 18);

// 28. Compare if 10 < 5.
console.log(10 < 5);

// 29. Check if 100 >= 100.
console.log(100 >= 100);

// 30. Check if 15 <= 20.
console.log(15 <= 20);

// 31. Check if 9 != 10.
console.log(9 != 10);

// 32. Check if 9 !== "9".
console.log(9 !== "9");




// 33. Print numbers from 1 to 10.
console.log("1 to 10:");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 34. Print numbers from 10 to 1.
console.log("10 to 1:");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// 35. Print numbers from 1 to 20.
console.log("1 to 20:");

for (let i = 1; i <= 20; i++) {
    console.log(i);
}


// 36. Print all even numbers from 1 to 20.
console.log("Even numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// 37. Print all odd numbers from 1 to 20.
console.log("Odd numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}


// 38. Print numbers divisible by 5 from 1 to 50.
console.log("Numbers divisible by 5:");

for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}


// 39. Print "Hello World" 10 times.
console.log("Hello World 10 times:");

for (let i = 1; i <= 10; i++) {
    console.log("Hello World");
}


// 40. Print your name 5 times.
console.log("Name 5 times:");

for (let i = 1; i <= 5; i++) {
    console.log("Ali");
}


// 41. Find the sum of numbers from 1 to 10.
let sum1 = 0;

for (let i = 1; i <= 10; i++) {
    sum1 += i;
}

console.log("Sum 1 to 10:", sum1);


// 42. Find the sum of numbers from 1 to 100.
let sum2 = 0;

for (let i = 1; i <= 100; i++) {
    sum2 += i;
}

console.log("Sum 1 to 100:", sum2);




// 43. Print the table of 2.
console.log("Table of 2:");

for (let i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}


// 44. Print the table of 5.
console.log("Table of 5:");

for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}


// 45. Print the table of 10.
console.log("Table of 10:");

for (let i = 1; i <= 10; i++) {
    console.log("10 x " + i + " = " + (10 * i));
}


// 46. Ask the user for a number and print its table.
let userNumber = Number(prompt("Enter a number to print its table:"));

console.log("Table of " + userNumber + ":");

for (let i = 1; i <= 10; i++) {
    console.log(userNumber + " x " + i + " = " + (userNumber * i));
}


// 47. Print tables from 1 to 5.
console.log("Tables from 1 to 5:");

for (let table = 1; table <= 5; table++) {

    console.log("Table of " + table);

    for (let i = 1; i <= 10; i++) {
        console.log(table + " x " + i + " = " + (table * i));
    }
}
