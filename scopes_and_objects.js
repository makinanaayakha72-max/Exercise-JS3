// TODO: Create a global variable called globalCount
let globalCount = 0
function increment (){
  globalCount++;
  console.log(`globalCount is now ${globalCount}`);
  
}
// TODO: Create a function that demonstrates local scope
function calculateTotal(price, quantity) {
  
  const taxRate = 0.15;
  let total = price * quantity;
  total += total * taxRate;

  for (let i = 0; i < 2; i++) {
    const loopNote = `Loop pass ${i}`; 
    console.log(loopNote);
  }

  console.log(typeof loopNote); 
  return total;
}

console.log(calculateTotal(100, 2)); 


function isAccessible(name, check) {
  try {
    check();
    console.log(`${name}: accessible`);
  } catch (err) {
    console.log(`${name}: ${err.name}`); // ReferenceError
  }
}

isAccessible("total", () => total);
isAccessible("taxRate", () => taxRate);
isAccessible("price", () => price);


console.log(calculateTotal(50, 1));  
console.log(calculateTotal(10, 10)); 
// TODO: Create a function that tries to modify both variables
function demonstrateLocalScope() {
  
  const message = "I'm local to this function";
  let counter = 0;

  if (true) {
    
    let blockScoped = "I only exist inside this if-block";
    var functionScoped = "var ignores block scope, but not function scope";
    console.log(blockScoped);
  }

  console.log(functionScoped); 

  function inner() {
    
    counter++;
    console.log(`${message} (inner call #${counter})`);
  }

  inner();
  inner();
}

demonstrateLocalScope();


console.log(typeof message); 

// TODO: Create a Student constructor function
function Student(name, age, grade) {
  
  if (!(this instanceof Student)) {
    return new Student(name, age, grade);
  }

  
  this.name = name;
  this.age = age;
  this.grade = grade;
  this.courses = [];
}


Student.prototype.enroll = function (course) {
  this.courses.push(course);
  return this; 
};

Student.prototype.introduce = function () {
  return `Hi, I'm ${this.name}, ${this.age} years old, in grade ${this.grade}.`;
};



// TODO: Create several student instances
function Student(name, age, grade) {
  if (!(this instanceof Student)) {
    return new Student(name, age, grade);
  }
  this.name = name;
  this.age = age;
  this.grade = grade;
  this.courses = [];
}

Student.prototype.enroll = function (course) {
  this.courses.push(course);
  return this;
};

Student.prototype.introduce = function () {
  return `Hi, I'm ${this.name}, ${this.age} years old, in grade ${this.grade}.`;
};


const alice = new Student("Alice", 16, 10);
const bob = new Student("Bob", 15, 9);
const thandi = new Student("Thandi", 17, 11);
const liam = new Student("Liam", 14, 8);


alice.enroll("Maths").enroll("Physics");
bob.enroll("History");
thandi.enroll("Biology").enroll("Chemistry").enroll("English");



const students = [alice, bob, thandi, liam];

students.forEach((student) => {
  console.log(student.introduce());
  console.log(`  Courses: ${student.courses.join(", ") || "none"}`);
});


const seniors = students.filter((s) => s.grade >= 10);
console.log(seniors.map((s) => s.name)); 


console.log(bob.courses === liam.courses); 
// TODO: Create an object literal with nested properties
const school = {
  name: "Table View High",
  founded: 1985,
  address: {
    street: "12 Main Road",
    city: "Cape Town",
    province: "Western Cape",
    coordinates: {
      lat: -33.82,
      lng: 18.49,
    },
  },
  principal: {
    name: "Mrs. Nkosi",
    contact: {
      email: "principal@example.com",
      phone: "021 555 0100",
    },
  },
  departments: [
    {
      name: "Science",
      teachers: ["Mr. Dlamini", "Ms. Jacobs"],
      courses: ["Physics", "Chemistry", "Biology"],
    },
    {
      name: "Humanities",
      teachers: ["Mr. van Wyk"],
      courses: ["History", "English"],
    },
  ],
  // Methods can live inside nested objects too
  facilities: {
    library: {
      open: true,
      hours: { weekdays: "08:00-16:00", saturday: "09:00-12:00" },
      describe() {
        return `Library is ${this.open ? "open" : "closed"} on weekdays: ${this.hours.weekdays}`;
      },
    },
  },
};