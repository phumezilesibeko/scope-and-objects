// TODO: Create a global variable called globalCount 
var globalCount = 8;


// TODO: Create a function that demonstrates local scope 


function demonstrateLocalScope() {
    const localCount = 10;
    console.log(localCount);
}

// TODO: Create a function that tries to modify both variables 

function modifyCounts() {
    globalCount += 1;
}

// TODO: Create a Student constructor function 
function Student(name, age) {
    this.name = name;
    this.age = age;
}

// TODO: Create several student instances 

const student1 = new Student("Alice", 20);
const student2 = new Student("Bob", 22);

// TODO: Create an object literal with nested properties 

const person = {
    name: "Charlie",
    age: 25,
    address: {
        street: "123 Main St",
        city: "Anytown"
    }
};