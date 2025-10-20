/**
 * BÀI 4: BIẾN, KIỂU DỮ LIỆU VÀ SỰ KHÁC NHAU GIỮA LET, CONST, VAR TRONG JAVASCRIPT
 * 
 * Nội dung chính:
 * 1. Các kiểu dữ liệu trong JavaScript
 * 2. Cách khai báo biến với var, let, const
 * 3. So sánh var, let, const
 * 4. Ví dụ thực tế và best practices
 */

// ========== 1. CÁC KIỂU DỮ LIỆU TRONG JAVASCRIPT ==========

// 1.1. Kiểu dữ liệu nguyên thủy (Primitive Types)
const string1 = "Đây là string";       // String - Chuỗi
const number1 = 123;                   // Number - Số
const boolean1 = true;                 // Boolean - Logic
const nullValue = null;                // Null - Rỗng
const undefinedValue = undefined;      // Undefined - Chưa định nghĩa
const symbol1 = Symbol("description");  // Symbol - Định danh duy nhất
const bigInt1 = 9007199254740991n;     // BigInt - Số nguyên lớn

// In ra kiểu dữ liệu của các biến
console.log("\n--- Kiểm tra kiểu dữ liệu nguyên thủy ---");
console.log("string1:", typeof string1);      // "string"
console.log("number1:", typeof number1);      // "number"
console.log("boolean1:", typeof boolean1);    // "boolean"
console.log("nullValue:", typeof nullValue);  // "object" (đây là bug lịch sử của JS)
console.log("undefined:", typeof undefinedValue); // "undefined"
console.log("symbol1:", typeof symbol1);      // "symbol"
console.log("bigInt1:", typeof bigInt1);      // "bigint"

// 1.2. Kiểu dữ liệu tham chiếu (Reference Types)
const array1 = [1, 2, 3];                // Array
const object1 = { name: "Object 1" };     // Object
const function1 = function() {};          // Function
const date1 = new Date();                // Date Object
const regExp1 = /abc/;                   // Regular Expression

console.log("\n--- Kiểm tra kiểu dữ liệu tham chiếu ---");
console.log("array1:", typeof array1);    // "object"
console.log("object1:", typeof object1);  // "object"
console.log("function1:", typeof function1); // "function"
console.log("date1:", typeof date1);      // "object"
console.log("regExp1:", typeof regExp1);  // "object"

// ========== 2. KHAI BÁO BIẾN VỚI VAR, LET, CONST ==========

// 2.1. Var - Function scope & Hoisting
console.log("\n--- Demo var và hoisting ---");
console.log("varDemo trước khai báo:", varDemo); // undefined (do hoisting)
var varDemo = "Var demo";
console.log("varDemo sau khai báo:", varDemo);

// 2.2. Let - Block scope & Temporal Dead Zone (TDZ)
console.log("\n--- Demo let và TDZ ---");
try {
    console.log(letDemo); // ReferenceError
} catch (e) {
    console.log("Không thể truy cập letDemo trước khi khai báo:", e.name);
}
let letDemo = "Let demo";
console.log("letDemo sau khai báo:", letDemo);

// 2.3. Const - Block scope & Không thể gán lại
console.log("\n--- Demo const ---");
const constDemo = "Const demo";
try {
    constDemo = "New value"; // TypeError
} catch (e) {
    console.log("Không thể gán lại giá trị cho const:", e.name);
}

// ========== 3. SO SÁNH VAR, LET, CONST ==========

// 3.1. Phạm vi (Scope)
console.log("\n--- Demo phạm vi của biến ---");

function scopeTest() {
    var functionVar = "Function var";
    
    if (true) {
        var blockVar = "Block var";    // Thuộc function scope
        let blockLet = "Block let";    // Thuộc block scope
        const blockConst = "Block const"; // Thuộc block scope
        
        console.log("Trong block:");
        console.log("blockVar:", blockVar);
        console.log("blockLet:", blockLet);
        console.log("blockConst:", blockConst);
    }
    
    console.log("\nNgoài block, trong function:");
    console.log("blockVar:", blockVar);     // Có thể truy cập
    try {
        console.log("blockLet:", blockLet); // ReferenceError
    } catch (e) {
        console.log("Không thể truy cập blockLet:", e.name);
    }
}

scopeTest();

// 3.2. Tái khai báo (Redeclaration)
console.log("\n--- Demo tái khai báo ---");
var x = 1;
var x = 2; // OK với var

let y = 1;
try {
    let y = 2; // SyntaxError
} catch (e) {
    console.log("Không thể tái khai báo với let:", e.name);
}

// ========== 4. VÍ DỤ THỰC TẾ VÀ BEST PRACTICES ==========

// 4.1. Object với const
console.log("\n--- Demo const với object ---");
const user = {
    name: "John",
    age: 30
};

user.age = 31; // OK - có thể thay đổi thuộc tính
console.log("user sau khi thay đổi age:", user);

try {
    user = { name: "Jane" }; // TypeError - không thể gán lại
} catch (e) {
    console.log("Không thể gán lại object cho const:", e.name);
}

// 4.2. Array với const
console.log("\n--- Demo const với array ---");
const numbers = [1, 2, 3];
numbers.push(4);    // OK - có thể thêm phần tử
numbers[0] = 10;    // OK - có thể thay đổi phần tử
console.log("numbers sau khi thay đổi:", numbers);

// 4.3. Best Practices
console.log("\n--- Best Practices ---");
console.log(`
NGUYÊN TẮC SỬ DỤNG BIẾN:
1. Sử dụng const là mặc định
2. Sử dụng let khi cần thay đổi giá trị
3. Tránh sử dụng var
4. Khai báo biến ở đầu scope
5. Sử dụng tên biến có ý nghĩa
6. Nhất quán trong cách đặt tên (camelCase)

LƯU Ý QUAN TRỌNG:
- const không làm cho object/array bất biến
- Sử dụng Object.freeze() nếu muốn object thực sự bất biến
- Cẩn thận với hoisting khi sử dụng var
- Hiểu rõ TDZ khi sử dụng let/const
`);

// Demo Object.freeze()
console.log("\n--- Demo Object.freeze() ---");
const frozenUser = Object.freeze({
    name: "Jane",
    age: 25
});

try {
    frozenUser.age = 26; // Không có tác dụng trong non-strict mode
    console.log("frozenUser sau khi cố gắng thay đổi:", frozenUser);
} catch (e) {
    console.log("Không thể thay đổi frozen object:", e.name);
}
