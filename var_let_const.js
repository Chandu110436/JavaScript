{
    console.log("var");
/*can be Redeclare
  can be update
*/

var age=20;
var age=30;
age=40;
console.log(age)


}


{
    console.log("let");
/*
cannot be redeclare
can be update

*/

let age=20;
/*let age=30;  Uncaught SyntaxError: Identifier 
                    'age' has already been declared */
age=40;
console.log(age)

let a;
console.log("a=",a)


}


{
    console.log("const")
 /*cannot be redeclare
      cannot be update
    */


    const age=20;
   /*age=40;   Uncaught TypeError:
                 Assignment to constant variable. */
 
    console.log(age)
    /*
    const a;
    console.log(a)
    Uncaught SyntaxError: Missing initializer in const declaration
    */

   
}