const ready = () => "tea";
const great = name => `Hello ${name}, ready for some ${ready()}?`;
const pair = ( first , second ) => first + " & " + second;


console.log(great("Ada")); // Output: "Hello Ada, ready for some tea?"
console.log(pair("Ada", "Lin")) ; // Output: "Ada & Lin"

const salePrice = price => price - 2;
const priceWithTax = price => {
  const tax = 1;
  return price + tax;
};
 
console.log(salePrice(10));
console.log(priceWithTax(10));

// Arrow function don't get their own this.
// Arrow function uses the this from the where it was defined. 

// this is a keyword that refers to a value determined by the context\
// in which javascript executes the function

const user = {
  name: "Rahul",
  age: 25,

  greet: function () {
    console.log(this.name);
  }
};

user.greet(); // Rahul


// the value by how the function is called, not where it is defined. : 
// Regular function uses the this from the where it was called.


// The value of this comes from the surrounding lexical scope.
//  In the case of arrow functions,


const person = {
    name: "Abhay",

    sayHello : function (){
        console.log(this.name);
    }
}

person.sayHello(); // Output: Abhay

function introduce() {
    return "Hi, I am " + this.name;
}


const person1 = { name: "Abhay", introduce };
const person2 = { name: "Rahul", introduce };

person1.introduce(); // Output: Hi, I am Abhay
person2.introduce(); // Output: Hi, I am Rahul


// the same regular functions have different this values
// depending how it is called.
// "use strict";

function show(){
    console.log(this);
}

// show() // browser or global object

const name = "Jai Jagarnath";
const personArr = {
    name: "Abhay",
    greet: () => {
        console.log(this.name);
    }
};


personArr.greet(); // Output: undefined

// it output defined because it gets this from the surrondinf the object deceleration
// Arrow functions do not automatically receive the object as this, even when they are written inside an object.


const userExample = {
    name : "Abhay",
    getName : () => {
        console.log(this.name);
    },

    getNameRegular : function() {
        console.log(this.name);
    }
}


userExample.getName(); // Output: undefined
userExample.getNameRegular(); // Output: Abhay

'use strict';

"use strict";

const userr = {
  name: "Rahul",

  greet: function () {
    console.log("Outer:", this.name);

    const inner = () => {
      console.log("Inner:", this.name);
    };

    inner();
  }
};

userr.greet();