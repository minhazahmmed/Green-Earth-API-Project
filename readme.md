# Live Link: [Green-Earth-API-Project](https://green-earth-project-api.netlify.app)

**1) What is the difference between var, let, and const?**  
Answer:  
var --> Function-scoped, can be redeclared & updated, hoisted.  
let --> Block-scoped, can be updated but not redeclared in the same scope.  
const --> Block-scoped, cannot be updated or redeclared.

**2) What is the difference between map(), forEach(), and filter()?**  
Answer:  
map() --> Returns a new array after applying a function to each element.  
forEach() --> Executes a function for each element but does not return a new array.  
filter() --> Returns a new array with elements that satisfy a condition.

**3) What are arrow functions in ES6?**  
Answer:  
Arrow functions are a shorter syntax for writing functions.
They don’t have their own this.  
Example:  
const add = (a, b) => a + b;

**4) How does destructuring assignment work in ES6?**   
Answer:  
Destructuring allows extracting values from arrays or objects into variables easily.  
Example:   
const [a, b] = [1, 2];       // Array destructuring  
const {name, age} = person;  // Object destructuring

**5) Explain template literals in ES6. How are they different from string concatenation?**  
Answer:    
Template literals use backticks (`) to embed variables and expressions using ${}. They allow multiline strings and string interpolation, unlike + concatenation.  

Example:   
const name = "Minhaz";  
console.log(`Hello, ${name}`);


