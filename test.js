console.assert(createMessage("Alice",20)==="Hello Alice! You are 20 years old.","Test1");console.assert(createMessage("John",18)==="Hello John! You are 18 years old.","Test2");console.assert(createMessage("Sara",25)==="Hello Sara! You are 25 years old.","Test3");console.log("All test cases passed!");Checks if a given number is prime.
 * 
 * @param {number} n - The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
// const n=parseInt();
const n = parseInt(process.argv[2]);
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

if (isPrime(n)) {
    console.log("Prime Number");
} else {
    console.log("Not Prime Number");
}

module.exports = isPrime;
[31/07, 11:07] +91 97905 16829: <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Template Literal Example</title>
  </head>
  <body>
    <h2 style="color:red;">Template Literal Example</h2>
    <label>Name:</label>
    <input type="text" id="name">
    <br><br>
    <label>Age:</label>
    <input type="number" id="age"><br><br>
    <button onclick="displayMessage()">Show Message</button>
    <h3 id="result"></h3>
    <script src="script.js"></script>
  </body>
</html>
[31/07, 11:07] +91 97905 16829: function createMessage(name, age)
{
  return `Hello ${name}! You are ${age} years old.`;
} 

function displayMessage()
{
  const name=document.getElementById("name").value;
  const age=document.getElementById("age").value;
  document.getElementById("result").textContent=createMessage(name,age);
}
