// Data browser ki localStorage mein save hota hai
const form = document.getElementById("studentForm");
const tableBody = document.getElementById("tableBody");
const emptyMsg = document.getElementById("empty");
const searchBox = document.getElementById("search");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

function saveToStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function render(list = students) {
    tableBody.innerHTML = "";
    emptyMsg.style.display = list.length ? "none" : "block";

    list.forEach((s) => {
        const realIndex = students.indexOf(s);
        const row = document.createElement("tr");
        row.innerHTML = `
      <td>${s.roll}</td>
      <td>${s.name}</td>
      <td>${s.course}</td>
      <td>${s.year}</td>
      <td>${s.phone}</td>
      <td>
        <button onclick="editStudent(${realIndex})">Edit</button>
        <button class="delete" onclick="deleteStudent(${realIndex})">Delete</button>
      </td>`;
        tableBody.appendChild(row);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const student = {
        roll: document.getElementById("roll").value.trim(),
        name: document.getElementById("name").value.trim(),
        course: document.getElementById("course").value.trim(),
        year: document.getElementById("year").value.trim(),
        phone: document.getElementById("phone").value.trim(),
    };

    const duplicate = students.some((s, i) => s.roll === student.roll && i !== editIndex);
    if (duplicate) {
        alert("Ye Roll No pehle se maujood hai!");
        return;
    }

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
        saveBtn.textContent = "Add Student";
    }

    saveToStorage();
    form.reset();
    render();
});

function editStudent(i) {
    const s = students[i];
    document.getElementById("roll").value = s.roll;
    document.getElementById("name").value = s.name;
    document.getElementById("course").value = s.course;
    document.getElementById("year").value = s.year;
    document.getElementById("phone").value = s.phone;
    editIndex = i;
    saveBtn.textContent = "Update Student";
}

function deleteStudent(i) {
    if (confirm("Kya aap sach mein delete karna chahte hain?")) {
        students.splice(i, 1);
        saveToStorage();
        render();
    }
}

clearBtn.addEventListener("click", () => {
    form.reset();
    editIndex = null;
    saveBtn.textContent = "Add Student";
});

searchBox.addEventListener("input", () => {
    const key = searchBox.value.toLowerCase();
    render(students.filter((s) => s.name.toLowerCase().includes(key) || s.roll.toLowerCase().includes(key)));
});

render();