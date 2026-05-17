// ==========================================
// 1. Student Attendance System
// ==========================================

const presentStudents = ["Roja", "Sri", "charitha"];
const absentStudents = ["Kavya", "Dhanya"];

// Merge arrays using spread operator
const finalStudents = [...presentStudents, ...absentStudents, "Priya"];

console.log("Final Student List:");
console.log(finalStudents);



// ==========================================
// 2. E-Commerce Cart
// ==========================================

const mobile = {
    brand: "Samsung",
    price: 45000
};

const charger = {
    chargerType: "Fast Charger",
    warranty: "1.5 Year"
};

// Merge objects using spread operator
const productDetails = {
    ...mobile,
    ...charger,
    deliveryDate: "22-May-2026"
};

console.log("\nFinal Product Details:");
console.log(productDetails);



// ==========================================
// 3. Food Delivery App
// ==========================================

function orderFood(...items) {
    console.log("\nFood Order Details:");
    console.log("Total items ordered:", items.length);
    console.log("First item:", items[0]);
    console.log("Last item:", items[items.length - 1]);
}

orderFood("Biriyani", "Burger", "Lassi", "Chicken 65");



// ==========================================
// 4. Employee Salary Filter
// ==========================================

const employees = [
    { name: "Roja", salary: 60000 },
    { name: "Sri", salary: 45000 },
    { name: "Charitha", salary: 75000 },
    { name: "Pavan", salary: 40000 }
];

// Filter employees with salary above 50000
const highSalaryEmployees = employees.filter(emp => emp.salary > 50000);

console.log("\nEmployees with Salary Above 50000:");
console.log(highSalaryEmployees);



// ==========================================
// 5. Online Game Score Board
// ==========================================

const scores = [100, 200, 150, 250, 300];

// Find total using reduce()
const totalScore = scores.reduce((total, score) => {
    return total + score;
}, 0);

console.log("\nTotal Score of All Players:");
console.log(totalScore);