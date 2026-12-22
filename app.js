// export const products = [
//     {
//         id: 1,
//         name: "iPhone 15 Pro",
//         category: "Smartphones",
//         price: 999,
//         stock: 15,
//     },
//     {
//         id: 2,
//         name: "Samsung Galaxy S24 Ultra",
//         category: "Smartphones",
//         price: 1199,
//         stock: 10,
//     },
//     {
//         id: 3,
//         name: "MacBook Air M3",
//         category: "Laptops",
//         price: 1099,
//         stock: 8,
//     },
//     { id: 4, name: "Dell XPS 15", category: "Laptops", price: 1499, stock: 5 },
//     {
//         id: 5,
//         name: "Sony WH-1000XM5",
//         category: "Headphones",
//         price: 399,
//         stock: 25,
//     },
//     {
//         id: 6,
//         name: "AirPods Pro 2",
//         category: "Headphones",
//         price: 249,
//         stock: 30,
//     },
//     { id: 7, name: "iPad Air", category: "Tablets", price: 599, stock: 12 },
//     {
//         id: 8,
//         name: "Apple Watch Series 9",
//         category: "Wearables",
//         price: 399,
//         stock: 18,
//     },
// ];
// let newProd = products.map((prod) => {
//     return { ...prod, stock: prod.stock + 10, discount: prod.price * 0.9 };
// });
// console.log(newProd);
// console.log(products);

// let newProd = products.filter((prod) => {
//     {
//         return prod.id % 2 === 0, prod.stock = 0
// };
// });
// console.log(newProd);
// console.log(products);

//                                                         Vazifa

// 1. Bahosi 5, 4, 3 bo’lgan o’quvchilarni ismlaridan iborat massiv
// qaytaruvchi getNamesByGrade(students, grade) funksiya tuzing.
// (map, filter)
// 5 baho - (85 - 100)
// 4 baho - (70 - 85)
// 3 baho – (60 - 70)

// const students = [
//     { name: "Quincy", percent: 96 },
//     { name: "Jason", percent: 84 },
//     { name: "Alexis", percent: 100 },
//     { name: "Sam", percent: 65 },
//     { name: "Katie", percent: 90 },
//     { name: "Anna", percent: 75 },
// ];
// const gradedStudents = students.map((student) => {
//     let grade = [];
//     if (student.percent >= 85) {
//         grade = 5;
//     } else if (student.percent >= 70) {
//         grade = 4;
//     } else if (student.percent >= 60) {
//         grade = 3;
//     }
//     return { ...student, grade };
// });

// function getNamesByGrade(students, grade) {
//     return students
//         .filter((student) => student.grade === grade)
//         .map((student) => student.name);
// }

// console.log(getNamesByGrade(gradedStudents, 5));

// 3. Massiv elementlari kvadratlaridan hosil bo’lgan massiv hosil
// qiling. (map)
// Input: [1, 2, 3, 4, 5]
// Output: [1, 4, 9, 16, 25]

// const input = [1, 2, 3, 4, 5];
// const output = input.map(num => num * num);
// console.log(output);

// 5. Satrdagi so’zlarning bosh harflarini oling. (split, map,
// join)
// Input: 'George Raymond Richard Martin'
// Output: 'GRRM'
// const name = "George Raymond Richard Martin";

// const result = name.split(" ");
// const overal = result.map((soz) => soz.charAt(0)).join("");

// console.log(overal);

// 6. Massivdagi eng yosh va eng qarilarni topib, ularni yoshlarini
// farqini toping. (sort).
// Input: [
// {name: 'John', age: 13},
// {name: 'Mark', age: 56},
// {name: 'Rachel', age: 45},
// {name: 'Nate', age: 67},
// {name: 'Jeniffer', age: 65}
// ];
// Output: 54

// const yoshlar = [
//     { name: "John", age: 13 },
//     { name: "Mark", age: 56 },
//     { name: "Rachel", age: 45 },
//     { name: "Nate", age: 67 },
//     { name: "Jeniffer", age: 65 },
// ];

// const tartiblangan = yoshlar.sort((a, b) => a.age - b.age);

// const engKichigi = tartiblangan[0].age;
// const engKattasi = tartiblangan[tartiblangan.length - 1].age;

// console.log(engKattasi - engKichigi);

// 7. N ta elementdan iborat massiv berilgan.
// Massiv elementlari orasidan juftlarini va toqlarini o'z ichiga
// oladigan massivlar hosil qilinsin. (filter).

// function massiv(son) {
//     let juft = son.filter((son) => {
//         return son % 2 === 0;
//     });

//     let toq = son.filter((son) => {
//         return son % 2 !== 0;
//     });

//     console.log(juft);
//     console.log(toq);
// }
// massiv([1, 2, 3, 4, 5, 6, 7, 8]);

// 9. Products massivini id, name, price, rating va discount
// bo'yicha sortlash; (sort)

// let products = [
//     { id: 3, name: "Telefon", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Noutbuk", price: 1000, rating: 4.8, discount: 20 },
//     { id: 4, name: "Sichqoncha", price: 50, rating: 3.9, discount: 5 },
//     { id: 2, name: "Klaviatura", price: 100, rating: 4.2, discount: 15 },
// ];

// 10. Rating bo'yicha eng kuchli product topilsin. (sort)

// let products = [
//     { id: 3, name: "Telefon", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Noutbuk", price: 1000, rating: 4.8, discount: 20 },
//     { id: 4, name: "Sichqoncha", price: 50, rating: 3.9, discount: 5 },
//     { id: 2, name: "Klaviatura", price: 100, rating: 4.2, discount: 15 },
// ];

// const res = products.sort((a, b) => {
//     return b.rating - a.rating;
// });
// console.log(res[0]);

// 11. Narxi eng past bo'lgan product topilsin. (sort)

// let products = [
//     { id: 3, name: "Telefon", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Noutbuk", price: 1000, rating: 4.8, discount: 20 },
//     { id: 4, name: "Sichqoncha", price: 50, rating: 3.9, discount: 5 },
//     { id: 2, name: "Klaviatura", price: 100, rating: 4.2, discount: 15 },
// ];

// const res = products.sort((a, b) => {
//     return a.price - b.price;
// })
// console.log(res[0]);

// 13. Faqatgina products nomlaridangina iborat bo'lgan massiv
// qaytaring. (map)

// let products = [
//     { id: 3, name: "Telefon", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Noutbuk", price: 1000, rating: 4.8, discount: 20 },
//     { id: 4, name: "Sichqoncha", price: 50, rating: 3.9, discount: 5 },
//     { id: 2, name: "Klaviatura", price: 100, rating: 4.2, discount: 15 },
// ];

// const res = products.map((nomi) => {
//     return nomi.name;
// });
// console.log(res);

// 14. Id si 5 bo'lgan elementni nomini qaytaruvchi dastur yozing.
// (find)

// let products = [
//     { id: 3, name: "Telefon", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Noutbuk", price: 1000, rating: 4.8, discount: 20 },
//     { id: 5, name: "Sichqoncha", price: 50, rating: 3.9, discount: 5 },
//     { id: 2, name: "Klaviatura", price: 100, rating: 4.2, discount: 15 },
// ];

// const res = products.find((raqam) => {
//     return raqam.id === 5;
// });
// console.log(res);

// 15. Id si 4 bo'lgan productni o'chiruvchi dastur yozing. (filter)

// let products = [
//     {
//         id: 6,
//         name: "Smarthpone",
//         price: 12000,
//         rating: 4.5,
//         discount: 20,
//     },
//     {
//         id: 2,
//         name: "Acer",
//         price: 10000,
//         rating: 4.3,
//         discount: 10,
//     },
//     {
//         id: 1,
//         name: "Mac book",
//         price: 17000,
//         rating: 4.7,
//         discount: 40,
//     },
//     {
//         id: 4,
//         name: "HP",
//         price: 21000,
//         rating: 4.1,
//         discount: 30,
//     },
//     {
//         id: 5,
//         name: "Dell",
//         price: 35000,
//         rating: 4.9,
//         discount: 30,
//     },
// ];

// const res = products.filter((yoqotish) => {
//     return yoqotish.id !==4;
// });
// console.log(res);

// 16. Berilgan satrni faqatgina harflardan iborat ekanligiga
// tekshiring (split, every)

// let str = "Bekzod";
// const res = str.split("").every((yangi) => {
//     return (yangi >= "a" && yangi <= "z") || (yangi >= "A" && yangi <= "Z");
// });
// console.log(res);

// 17. Massiv truthy va falsy elementlardan tuzilgan. O’sha
// massivdagi truthy va falsy elementlarni alohida massivlarga
// ajratib object qilib qaytaruvchi getTruthyFalsy funksiya tuzing.
// (filter)
// Input: [false, 1, 10, "", null, "abdulaziz", 1.13, 0]
// Output: {truthy: [1, 10, "abdulaziz", 1.13], falsy: [false, "",
// null, 0]}

// 18. Satr berilgan.
// Satrdagi so'zlar uzunligidan iborat bo'lgan massiv qaytaring.
// (split, map)
// Input: "Men Abdulaziz Programmerman"
// Outpu: [3, 9, 13]

// let soz = "Men Abdulaziz Programmerman";
// const res = soz.split(" ").map((soz) => {
//     return soz.length;
// });
// console.log(res);

// 19. Satrni bo'sh joy bor yoki yo'qligini tekshiring. (split,
// some)
// Input: "Men Abdulaziz Programmerman"
// Output: true

// let soz = "Men Abdulaziz Programmerman";
// const res = soz.split("").some((soz) => {
//     return soz === " ";
// });
// console.log(res);

// 20. Objectning kalit va qiymatlarining string ko'rinishidagi
// yig'indisidan iborat massiv qaytaring. (Object.entries, map,
// join)
// Input: {a: 2, b: 5, c: 7}
// Output: ['a2', 'b5', 'c7']

// let obj = { a: 2, b: 5, c: 7 };
// const res = Object.entries(obj).map((item) => {
//     return item.join("");
// });

// console.log(res);

// 23. grade propertyga protcent 90-100 o'rtasida bo'lsa 5, 80-90
// o'rtasida bo'lsa 4, 70-80 o'rtasida bo'lsa 3 bahoni, qolgan
// holatlarda 2 bahoni o'zlashtiring.(map)

// let students = [
//     { name: "Ali", grade: 95 },
//     { name: "Vali", grade: 85 },
//     { name: "Sardor", grade: 75 },
//     { name: "Akmal", grade: 60 },
// ];

// const res = students.map((yangi) => {
//     if (yangi.grade >= 90 && yangi.grade <= 100) {
//         return { ...yangi, grade: 5 };
//     } else if (yangi.grade >= 80 && yangi.grade < 90) {
//         return { ...yangi, grade: 4 };
//     } else if (yangi.grade >= 70 && yangi.grade < 80) {
//         return { ...yangi, grade: 3 };
//     } else {
//         return { ...yangi, grade: 2 };
//     }
// });
// console.log(res);

// 24. isPassed propertyga protcent 70 dan o'tsa true, aks holda
// false qiymat o'zlashtirilsin. (map)

// let students = [
//     { name: "Ali", grade: 95 },
//     { name: "Vali", grade: 65 },
//     { name: "Sardor", grade: 75 },
//     { name: "Akmal", grade: 50 },
// ];
// const res = students.map((yangi) => {
//     return {
//         ...yangi,
//         isPassed: yangi.grade > 70,
//     };
// });

// console.log(res);


