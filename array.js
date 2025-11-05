 //let fruits=[];
// fruits.push("apple");
// fruits.push("banana");
// fruits.push("cherry");

// console.log(fruits);
// fruits.shift();
// console.log(fruits);
let cars = ['bmw','alto','baleno','audi']
console.log(cars.length)

cars.forEach((car)=>{
    console.log(car)
})

cars.map((car,index)=>{
    console.log(car+' '+index)
    if (car=="alto"){
        cars[index]='ferrari'
    }
})

cars=cars.filter((car,index)=>{
    return car!='baleno'
})
console.log(cars)

console.log(cars.indexOf('audi'))

let name = 'Shreyas Damle'
let nameArray = name.split(" ")
console.log(nameArray)
console.log(cars.join("@"))