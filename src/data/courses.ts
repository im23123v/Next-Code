import { Course } from '../types/course';

export const courses: Course[] = [
  {
    id: 'javascript-fundamentals',
    title: 'JavaScript Fundamentals',
    description: 'Master the basics of JavaScript programming with hands-on coding exercises',
    thumbnail: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    instructor: 'Dr. Sarah Chen',
    duration: '8 hours',
    level: 'Beginner',
    category: 'Programming',
    enrolled: 1247,
    rating: 4.8,
    lessons: [
      {
        id: 'variables-and-data-types',
        title: 'Variables and Data Types',
        description: 'Learn about JavaScript variables, data types, and basic operations',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '12:30',
        codeTemplate: `// Welcome to JavaScript Fundamentals!
// Let's start with variables and data types

// TODO: Declare a variable called 'name' and assign it your name
let name = ""; // Type your name here

// TODO: Declare a variable called 'age' and assign it your age
let age = 0; // Enter your age

// TODO: Declare a variable called 'isStudent' and set it to true
let isStudent = false; // Set to true

// TODO: Create an array called 'hobbies' with at least 3 hobbies
let hobbies = []; // Add your hobbies: ["reading", "coding", "gaming"]

// TODO: Create an object called 'person' with name, age, and isStudent properties
let person = {
  // name: name,
  // age: age,
  // isStudent: isStudent
};

// Advanced: Try using template literals
const introduction = \`Hello, my name is \${name} and I am \${age} years old\`;

// Display the results
console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Hobbies:", hobbies);
console.log("Person:", person);
console.log("Introduction:", introduction);

// Test your understanding:
// 1. What happens if you don't declare a variable with let/const?
// 2. Can you change the value of a const variable?
// 3. What's the difference between == and === in JavaScript?`,
        expectedOutput: 'Variables should be properly declared and logged to console',
        quiz: {
          questions: [
            {
              id: 'q1',
              question: 'Which keyword is used to declare a variable in JavaScript?',
              options: ['var', 'let', 'const', 'All of the above'],
              correctAnswer: 3,
              explanation: 'JavaScript supports var, let, and const for variable declaration, each with different scoping rules.'
            },
            {
              id: 'q2',
              question: 'What data type is the value "Hello World"?',
              options: ['Number', 'String', 'Boolean', 'Object'],
              correctAnswer: 1,
              explanation: 'Text enclosed in quotes is a string data type in JavaScript.'
            },
            {
              id: 'q3',
              question: 'Which of these is NOT a primitive data type in JavaScript?',
              options: ['String', 'Number', 'Array', 'Boolean'],
              correctAnswer: 2,
              explanation: 'Array is a complex data type (object), while String, Number, and Boolean are primitive types.'
            }
          ]
        }
      },
      {
        id: 'functions-and-scope',
        title: 'Functions and Scope',
        description: 'Understand how to create and use functions in JavaScript',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        duration: '15:45',
        codeTemplate: `// Functions and Scope in JavaScript

// TODO: Create a function called 'greetUser' that takes a name parameter
// and returns "Hello, [name]!"
function greetUser(name) {
  // Hint: Use template literals or string concatenation
  return \`Hello, \${name}!\`;
}

// TODO: Create an arrow function called 'calculateArea' that takes width and height
// and returns the area (width * height)
const calculateArea = (width, height) => {
  // Arrow functions are great for simple calculations
  return width * height;
};

// TODO: Create a function called 'isEven' that takes a number
// and returns true if it's even, false if it's odd
function isEven(number) {
  // Hint: Use the modulo operator (%)
  return number % 2 === 0;
}

// TODO: Create a function called 'getFullName' that takes firstName and lastName
// and returns the full name with a space in between
const getFullName = (firstName, lastName) => {
  // Simple string concatenation
  return firstName + " " + lastName;
};

// Advanced: Higher-order function example
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = numbers.filter(isEven);
console.log("Even numbers:", evenNumbers);

// Test your functions
console.log(greetUser("Alice"));
console.log("Area:", calculateArea(5, 3));
console.log("Is 4 even?", isEven(4));
console.log("Is 7 even?", isEven(7));
console.log("Full name:", getFullName("John", "Doe"));

// Challenge: Can you create a recursive function to calculate factorial?
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial of 5:", factorial(5));`,
        expectedOutput: 'Functions should work correctly and produce expected outputs',
        quiz: {
          questions: [
            {
              id: 'f1',
              question: 'What is the difference between function declaration and arrow function?',
              options: ['No difference', 'Arrow functions are hoisted', 'Function declarations are hoisted', 'Arrow functions cannot have parameters'],
              correctAnswer: 2,
              explanation: 'Function declarations are hoisted, meaning they can be called before they are defined in the code.'
            },
            {
              id: 'f2',
              question: 'What does "return" do in a function?',
              options: ['Prints the value', 'Exits the function and returns a value', 'Declares a variable', 'Creates a loop'],
              correctAnswer: 1,
              explanation: 'The return statement exits the function and returns a value to the caller.'
            }
          ]
        }
      },
      {
        id: 'arrays-and-objects',
        title: 'Arrays and Objects',
        description: 'Master JavaScript arrays and objects for data manipulation',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        duration: '18:20',
        codeTemplate: `// Arrays and Objects in JavaScript

// TODO: Create an array called 'fruits' with 5 different fruits
let fruits = ["apple", "banana", "orange", "grape", "strawberry"];

// TODO: Add a new fruit to the end of the array using push()
fruits.push("mango");

// TODO: Remove the first fruit using shift()
let firstFruit = fruits.shift();
console.log("Removed fruit:", firstFruit);

// TODO: Create an object called 'student' with properties:
// name, age, grade, and subjects (array)
let student = {
  name: "John Doe",
  age: 20,
  grade: "A",
  subjects: ["Math", "Physics", "Computer Science"]
};

// TODO: Add a new subject to the student's subjects array
student.subjects.push("Chemistry");

// TODO: Create a method called 'introduce' that returns a string
// like "Hi, I'm [name] and I'm [age] years old"
student.introduce = function() {
  return \`Hi, I'm \${this.name} and I'm \${this.age} years old\`;
};

// TODO: Use array methods to find all fruits that contain the letter 'a'
let fruitsWithA = fruits.filter(fruit => {
  return fruit.toLowerCase().includes('a');
});

// Advanced array methods demonstration
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const sum = numbers.reduce((acc, num) => acc + num, 0);

console.log("Original numbers:", numbers);
console.log("Doubled:", doubled);
console.log("Sum:", sum);

// Display results
console.log("Fruits:", fruits);
console.log("Student:", student);
console.log("Introduction:", student.introduce());
console.log("Fruits with 'a':", fruitsWithA);

// Object destructuring example
const { name, age, subjects } = student;
console.log("Destructured:", { name, age, subjects });

// Spread operator with arrays
const moreFruits = ["kiwi", "pineapple"];
const allFruits = [...fruits, ...moreFruits];
console.log("All fruits:", allFruits);`,
        expectedOutput: 'Arrays and objects should be properly manipulated and methods should work',
        quiz: {
          questions: [
            {
              id: 'a1',
              question: 'Which method adds an element to the end of an array?',
              options: ['unshift()', 'push()', 'pop()', 'shift()'],
              correctAnswer: 1,
              explanation: 'push() adds one or more elements to the end of an array.'
            },
            {
              id: 'a2',
              question: 'How do you access a property of an object?',
              options: ['object[property]', 'object.property', 'Both A and B', 'object->property'],
              correctAnswer: 2,
              explanation: 'JavaScript objects can be accessed using both dot notation (object.property) and bracket notation (object["property"]).'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'react-basics',
    title: 'React Fundamentals',
    description: 'Build modern web applications with React and JSX',
    thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    instructor: 'Prof. Michael Rodriguez',
    duration: '12 hours',
    level: 'Intermediate',
    category: 'Web Development',
    enrolled: 892,
    rating: 4.9,
    lessons: [
      {
        id: 'jsx-components',
        title: 'JSX and Components',
        description: 'Learn the basics of JSX syntax and creating React components',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '16:40',
        codeTemplate: `// React JSX and Components
import React from 'react';

// TODO: Create a functional component called 'Welcome'
// that accepts a 'name' prop and displays "Welcome, [name]!"
function Welcome({ name }) {
  return (
    <div className="welcome-container">
      <h1>Welcome, {name}!</h1>
      <p>We're excited to have you here.</p>
    </div>
  );
}

// TODO: Create a component called 'UserCard' that accepts props:
// name, email, and profileImage
function UserCard({ name, email, profileImage }) {
  return (
    <div className="user-card">
      <img src={profileImage} alt={name} className="profile-image" />
      <div className="user-info">
        <h3>{name}</h3>
        <p>{email}</p>
        <button onClick={() => alert(\`Hello \${name}!\`)}>
          Say Hello
        </button>
      </div>
    </div>
  );
}

// TODO: Create a component that renders a list of users
function UserList({ users }) {
  return (
    <div className="user-list">
      <h2>User Directory</h2>
      {users.map(user => (
        <UserCard 
          key={user.id}
          name={user.name}
          email={user.email}
          profileImage={user.profileImage}
        />
      ))}
    </div>
  );
}

// Advanced: Custom Hook example
function useCounter(initialValue = 0) {
  const [count, setCount] = React.useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}

// Component using the custom hook
function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);
  
  return (
    <div className="counter">
      <h3>Count: {count}</h3>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// Example usage:
const sampleUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@email.com', profileImage: '/avatar1.jpg' },
  { id: 2, name: 'Bob Smith', email: 'bob@email.com', profileImage: '/avatar2.jpg' },
  { id: 3, name: 'Carol Davis', email: 'carol@email.com', profileImage: '/avatar3.jpg' }
];

export default function App() {
  return (
    <div className="app">
      <Welcome name="React Developer" />
      <Counter />
      <UserList users={sampleUsers} />
    </div>
  );
}

// CSS-in-JS example (styled-components style)
const styles = {
  welcomeContainer: {
    padding: '20px',
    textAlign: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px'
  },
  userCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '8px',
    display: 'flex',
    alignItems: 'center'
  },
  profileImage: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    marginRight: '16px'
  }
};`,
        expectedOutput: 'Components should render properly with props',
        quiz: {
          questions: [
            {
              id: 'r1',
              question: 'What is JSX?',
              options: ['A new programming language', 'JavaScript XML syntax extension', 'A CSS framework', 'A database query language'],
              correctAnswer: 1,
              explanation: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in JavaScript.'
            },
            {
              id: 'r2',
              question: 'How do you pass data to a React component?',
              options: ['Through props', 'Through state', 'Through context', 'All of the above'],
              correctAnswer: 0,
              explanation: 'Props (properties) are the primary way to pass data from parent to child components in React.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'python-basics',
    title: 'Python Programming',
    description: 'Learn Python from scratch with practical examples',
    thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    instructor: 'Dr. Emily Watson',
    duration: '10 hours',
    level: 'Beginner',
    category: 'Programming',
    enrolled: 2156,
    rating: 4.7,
    lessons: [
      {
        id: 'python-basics',
        title: 'Python Basics',
        description: 'Introduction to Python syntax and basic operations',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        duration: '14:25',
        codeTemplate: `# Python Programming Basics

# TODO: Create a variable called 'message' with your favorite quote
message = "Code is poetry written in logic."

# TODO: Create a list called 'numbers' with the first 5 even numbers
numbers = [2, 4, 6, 8, 10]

# TODO: Create a dictionary called 'person' with keys: name, age, city
person = {
    "name": "Alice Johnson",
    "age": 25,
    "city": "San Francisco"
}

# TODO: Write a function called 'calculate_sum' that takes two parameters
# and returns their sum
def calculate_sum(a, b):
    """Calculate the sum of two numbers."""
    return a + b

# TODO: Write a function called 'is_palindrome' that checks if a string
# is the same when reversed
def is_palindrome(text):
    """Check if a string is a palindrome."""
    # Convert to lowercase and remove spaces for better checking
    clean_text = text.lower().replace(" ", "")
    return clean_text == clean_text[::-1]

# Advanced: List comprehension example
squares = [x**2 for x in range(1, 11)]
print("Squares of 1-10:", squares)

# Advanced: Lambda function with filter
even_numbers = list(filter(lambda x: x % 2 == 0, range(1, 21)))
print("Even numbers 1-20:", even_numbers)
# TODO: Use a for loop to print each number in the 'numbers' list
# along with its square
for number in numbers:
    square = number ** 2
    print(f"Number: {number}, Square: {square}")

# Advanced: Dictionary comprehension
number_squares = {num: num**2 for num in numbers}
print("Number squares dict:", number_squares)

# Advanced: Exception handling
def safe_divide(a, b):
    """Safely divide two numbers with error handling."""
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "Cannot divide by zero!"
    except TypeError:
# Class example
class Student:
    def __init__(self, name, age, grade):
        self.name = name
        self.age = age
        self.grade = grade
        self.courses = []
    
    def add_course(self, course):
        self.courses.append(course)
    
    def get_info(self):
        return f"Student: {self.name}, Age: {self.age}, Grade: {self.grade}"

# Create a student instance
student = Student("John Doe", 20, "A")
student.add_course("Python Programming")
student.add_course("Data Structures")
        return "Invalid input types!"
# Test your functions
print("Message:", message)
print("Numbers:", numbers)
print("Sum of 5 and 3:", calculate_sum(5, 3))
print("Is 'radar' a palindrome?", is_palindrome("radar"))
print("Is 'hello' a palindrome?", is_palindrome("hello"))
print("Is 'A man a plan a canal Panama' a palindrome?", is_palindrome("A man a plan a canal Panama"))
print("Person info:", person)
print("Safe division 10/2:", safe_divide(10, 2))
print("Safe division 10/0:", safe_divide(10, 0))
print("Student info:", student.get_info())
print("Student courses:", student.courses)

# File I/O example (commented out for web environment)
# with open('example.txt', 'w') as file:
#     file.write("Hello, Python!")

# Regular expressions example
import re

email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
test_emails = ["user@example.com", "invalid-email", "test@domain.org"]

for email in test_emails:
    if re.match(email_pattern, email):
        print(f"✓ {email} is valid")
    else:
        print(f"✗ {email} is invalid")`,
        expectedOutput: 'Python code should execute without errors and produce correct results',
        quiz: {
          questions: [
            {
              id: 'p1',
              question: 'Which of the following is used to define a function in Python?',
              options: ['function', 'def', 'define', 'func'],
              correctAnswer: 1,
              explanation: 'The "def" keyword is used to define functions in Python.'
            },
            {
              id: 'p2',
              question: 'What data type is [1, 2, 3, 4] in Python?',
              options: ['Tuple', 'Dictionary', 'List', 'Set'],
              correctAnswer: 2,
              explanation: 'Square brackets [] define a list in Python, which is an ordered, mutable collection.'
            }
          ]
        }
      }
    ]
  }
];