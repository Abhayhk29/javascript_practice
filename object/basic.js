// const user = {
//   name: 'John Doe',
//   age: 30,
//   email: 'john.doe@example.com'
// }


// console.log("age" in user); // true
// console.log(Object.hasOwn(user, "toString")); // false

// const codes = {};
// codes.name = "Ada";
// codes[20] = "twenty";
// codes[3] = "three";
// codes["01"] = "leading zero";
// codes.added = "last";
// console.log(codes); // { '3': 'three', '20': 'twenty', '01': 'leading zero', name: 'Ada', added: 'last' }
// console.log(Object.keys(codes).join(" → "));


// for (const key in codes) {
//   console.log(key);
// }


// for (const element of Object.keys(codes)) {
//     console.log(element);
// }

const user = { name: "Ada", "first-name": "Ada", age: 36 };
const key = "age";
console.log(user.name);
console.log(user[key]);
console.log(user.key);


const dog = {
    name: "Buddy",
    age: 5,
    bark: function() {
        console.log("Woof!" + this.name);
    }
}


dog.bark(); // Output: Woof!Buddy

const fg = { name:"john", age: 30, email:"john@example.com", ...dog }
// const fg = { age: 30, email:"john@example.com", ...dog,name:"john" }

fg.bark(); // Output: Woof!Buddy

// "use strict";

// function introduce() {
//   return "Hi, I am " + this.name;
// }
 
// const ada = { name: "Ada", introduce };
// const lin = { name: "Lin", introduce };
 
// console.log(ada.introduce());


const name = {
    name : "abhay",
    getName : () => {
        return () => {
            console.log(this.name);
        }
        // console.log(this.name);
    }
}

name.getName(); 


function introduce() {
  return "Hi, I am " + this.name;
}
 
const ada = { name: "Ada", introduce };
const lin = { name: "Lin", introduce };

const speak = ada.introduce.bind(ada);
console.log(speak());