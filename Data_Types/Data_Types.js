/*Data Types 
    Primitive data types   1.Number, 2.String, 3.Boolean, 4.Undefined, 5.Null,  6.Symbol,  7.BigInt
    Non-Primitive data types  1.Object,  2.Array,  3.Function
*/

let fullname="chandu"; //String
console.log(fullname,"String");  //output chandu
let age=20;  //number  
console.log(age,"Number");  //output 20
let x = null;//No value
console.log(x,"Null");
let y=undefined; //Undefined value
console.log(y,"Undefined");
let ispass=true; //Boolean
console.log(ispass,"Boolean");
let length=BigInt(20); //BigInt
console.log(length,"BigInt");
let sym=Symbol("chandu");  //Symbol 
console.log(sym,"Symbol");

//Object
let student = {
    name: "Chandu",
    age: 20,
    branch: "CSE"
};
console.log(student.name);
console.log(student.age);

//Array
let subjects = ["JavaScript", "Python", "DBMS"];
console.log(subjects[0]);
console.log(subjects[1]);
console.log(subjects);


//Function
function greet() {
    console.log("Hello Chandu");
}
greet();