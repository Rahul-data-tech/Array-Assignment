//task 1

let tasks = []; // array to store tasks

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push(task);
  taskInput.value = "";
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

function clearAll() {
  tasks = [];
  displayTasks();
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${task}
      <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
    `;
    taskList.appendChild(li);
  });
}

//Task 2

let marks = []; // array to store marks

function addMark() {
  const input = document.getElementById("markInput");
  const mark = Number(input.value);

  if (input.value === "" || mark < 0) {
    alert("Please enter a valid mark");
    return;
  }

  marks.push(mark);
  input.value = "";
}

function calculate() {
  if (marks.length === 0) {
    alert("No marks added");
    return;
  }

  let total = 0;
  let highest = marks[0];
  let lowest = marks[0];

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];

    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
  }

  let average = (total / marks.length).toFixed(2);

  document.getElementById("total").textContent = total;
  document.getElementById("average").textContent = average;
  document.getElementById("highest").textContent = highest;
  document.getElementById("lowest").textContent = lowest;
}

function resetAll() {
  marks = [];
  document.getElementById("markInput").value = "";
  document.getElementById("total").textContent = 0;
  document.getElementById("average").textContent = 0;
  document.getElementById("highest").textContent = 0;
  document.getElementById("lowest").textContent = 0;
}

//Task 3

// Predefined array
const items = ["audi", "bmw", "tata", "honda", "kia", "toyota"];

const arrayDisplay = document.getElementById("arrayDisplay");
const message = document.getElementById("message");

// Display array initially
function displayArray(highlightIndex = -1) {
  arrayDisplay.innerHTML = "";

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "array-item";

    if (index === highlightIndex) {
      div.classList.add("highlight");
    }

    div.textContent = item;
    arrayDisplay.appendChild(div);
  });
}

// Search function
function searchValue() {
  const value = document.getElementById("searchInput").value.trim();

  if (value === "") {
    message.textContent = "Please enter a value";
    displayArray();
    return;
  }

  const index = items.indexOf(value);

  if (index !== -1) {
    message.textContent = "Value Found!";
    displayArray(index);
  } else {
    message.textContent = "Not Found";
    displayArray();
  }
}

// Initial render
displayArray();

//Task 4

let numbers = []; // array to store user input numbers

function addNumber() {
  const input = document.getElementById("numberInput");
  const num = Number(input.value);

  if (input.value === "") {
    alert("Please enter a number");
    return;
  }

  numbers.push(num);
  input.value = "";
}

function showEven() {
  const even = numbers.filter(n => n % 2 === 0);
  document.getElementById("evenNumbers").textContent = even.join(", ");
}

function showOdd() {
  const odd = numbers.filter(n => n % 2 !== 0);
  document.getElementById("oddNumbers").textContent = odd.join(", ");
}

function clearAll() {
  numbers = [];
  document.getElementById("numberInput").value = "";
  document.getElementById("evenNumbers").textContent = "";
  document.getElementById("oddNumbers").textContent = "";
}

//Task 5

let names = []; // array to store names

function addName() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (name === "") {
    alert("Please enter a name");
    return;
  }

  names.push(name);
  input.value = "";
  displayNames();
}

function sortNames() {
  names.sort();
  displayNames();
}

function resetAll() {
  names = [];
  document.getElementById("nameInput").value = "";
  document.getElementById("nameList").innerHTML = "";
}

function displayNames() {
  const list = document.getElementById("nameList");
  list.innerHTML = "";

  names.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
}
