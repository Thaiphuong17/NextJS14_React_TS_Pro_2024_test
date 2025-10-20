console.log("=== 1. KIỂU DỮ LIỆU TRONG JAVASCRIPT ===");

// 1.1 Kiểu nguyên thủy (Primitive Types)
console.log("\n1.1 Kiểu nguyên thủy:");
const myString = "Hello";               
const myNumber = 123;                   
const myBoolean = true;                
const myNull = null;                   
const myUndefined = undefined;         
const mySymbol = Symbol("description"); 
const myBigInt = 9007199254740991n;    

console.log("String:", myString);
console.log("Number:", myNumber);
console.log("Boolean:", myBoolean);
console.log("Null:", myNull);
console.log("Undefined:", myUndefined);
console.log("Symbol:", mySymbol.toString());
console.log("BigInt:", myBigInt);

// 1.2 Kiểu tham chiếu (Reference Types)
console.log("\n1.2 Kiểu tham chiếu:");
const myObject = { name: "John" };     
const myArray = [1, 2, 3];            
const myFunction = function() {};      

console.log("Object:", myObject);
console.log("Array:", myArray);
console.log("Function:", myFunction.toString());

console.log("\n=== 2. KHAI BÁO BIẾN VỚI VAR, LET, CONST ===");

// 2.1 VAR - Function scope & Hoisting
console.log("\n2.1 VAR - Demo hoisting:");
console.log("varVariable trước khai báo:", varVariable); 
var varVariable = "Tôi là var";
console.log("varVariable sau khai báo:", varVariable);
var varVariable = "Var có thể khai báo lại";
console.log("varVariable sau khai báo lại:", varVariable);
varVariable = "Var có thể gán lại giá trị";
console.log("varVariable sau gán lại:", varVariable);

// 2.2 LET
console.log("\n2.2 LET - Demo block scope và không hoisting:");
let letVariable = "Tôi là let";
console.log("letVariable ban đầu:", letVariable);
letVariable = "Let có thể gán lại giá trị";
console.log("letVariable sau gán lại:", letVariable);

// 2.3 CONST
console.log("\n2.3 CONST - Demo không thể gán lại:");
const constVariable = "Tôi là const";
console.log("constVariable:", constVariable);

console.log("\n=== 3. PHẠM VI BIẾN (SCOPE) ===");

// 3.1 Function Scope
console.log("\n3.1 Function Scope (var):");
function functionScope() {
    var insideVar = "Tôi chỉ tồn tại trong function";
    console.log("Bên trong function:", insideVar);
}
functionScope();

// 3.2 Block Scope
console.log("\n3.2 Block Scope (let/const):");
{
    let blockLet = "Tôi chỉ tồn tại trong block";
    const blockConst = "Tôi cũng chỉ tồn tại trong block";
    console.log("Bên trong block - let:", blockLet);
    console.log("Bên trong block - const:", blockConst);
}

console.log("\n=== 4. ĐẶC ĐIỂM CỦA CONST VỚI OBJECT ===");

// 4.1 Const với Object
console.log("\n4.1 Const với Object:");
const person = {
    name: "John",
    age: 30
};
console.log("person ban đầu:", person);
person.age = 31;
console.log("person sau khi thay đổi thuộc tính:", person);

// 4.2 Const với Array
console.log("\n4.2 Const với Array:");
const numbers = [1, 2, 3];
console.log("numbers ban đầu:", numbers);
numbers.push(4);
numbers[0] = 10;
console.log("numbers sau khi thay đổi:", numbers);

console.log("\n=== 5. KIỂM TRA KIỂU DỮ LIỆU ===");
console.log("typeof myString:", typeof myString);
console.log("typeof myNumber:", typeof myNumber);
console.log("typeof myObject:", typeof myObject);
console.log("typeof myFunction:", typeof myFunction);
console.log("typeof myUndefined:", typeof myUndefined);
console.log("typeof myNull:", typeof myNull, "(bug lịch sử của JS)");