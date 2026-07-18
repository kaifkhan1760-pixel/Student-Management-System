// ===============================
// Select Elements
// ===============================

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submitBtn");
const logoutBtn = document.getElementById("logoutBtn");

const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");
const totalBatches = document.getElementById("totalBatches");

// ===============================
// Variables
// ===============================

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const course = document.getElementById("course");
const batch = document.getElementById("batch");

const batchData = {
    "Java Full Stack": ["Java FS-01", "Java FS-02", "Java FS-03"],
    "Python Full Stack": ["Python FS-01", "Python FS-02"],
    "MERN Stack": ["MERN-01", "MERN-02"],
    "MEAN Stack": ["MEAN-01"],
    "Data Science": ["DS-01", "DS-02"],
    "Artificial Intelligence": ["AI-01"],
    "Machine Learning": ["ML-01"],
    "Cyber Security": ["CS-01", "CS-02"],
    "Cloud Computing": ["CC-01"],
    "UI/UX Design": ["UIUX-01"]
};

course.addEventListener("change", function () {

    batch.innerHTML = '<option value="">🏫 Select Batch</option>';

    const selectedCourse = this.value;

    if (batchData[selectedCourse]) {

        batchData[selectedCourse].forEach(function (item) {

            const option = document.createElement("option");

            option.value = item;
            option.textContent = item;

            batch.appendChild(option);

        });

    }

});

// ===============================
// Initial Load
// ===============================

displayStudents();
updateDashboard();

// Search
searchInput.addEventListener("keyup", displayStudents);

// ===============================
// Dashboard Counter
// ===============================

function updateDashboard() {

    totalStudents.textContent = students.length;

    const courses = new Set();
    const batches = new Set();

    students.forEach(function(student){

        courses.add(student.course);
        batches.add(student.batch);

    });

    totalCourses.textContent = courses.size;
    totalBatches.textContent = batches.size;

}

// ===============================
// Logout
// ===============================

logoutBtn.addEventListener("click", function(){

    if(confirm("Are you sure you want to logout?")){

        localStorage.removeItem("isLoggedIn");

        window.location.href = "login.html";

    }

});

// ===============================
// Add Student
// ===============================

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const student = {

        id: document.getElementById("studentId").value.trim(),

        name: document.getElementById("studentName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        course: document.getElementById("course").value.trim(),

        batch: document.getElementById("batch").value.trim()

    };

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(student.email)) {

        alert("Please enter a valid email address.");

        return;

    }

    // Phone Validation

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(student.phone)) {

        alert("Phone number must contain exactly 10 digits.");

        return;

    }

    // Duplicate Student ID

    const duplicate = students.find(function (s, index) {

        return s.id === student.id && index !== editIndex;

    });

    if (duplicate) {

        alert("Student ID already exists!");

        return;

    }

    // Add or Update Student

    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;

        editIndex = -1;

        submitBtn.textContent = "Add Student";

    }

    // Save Data

    localStorage.setItem("students", JSON.stringify(students));

    // Refresh Dashboard

    displayStudents();

    updateDashboard();

    updateReports();

    // Reset Form

    studentForm.reset();

});

// ===============================
// Display Students
// ===============================

function displayStudents() {

    studentTable.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student){

        return student.name.toLowerCase().includes(searchText);

    });

    if(filteredStudents.length === 0){

        studentTable.innerHTML = `

        <tr>

            <td colspan="7">

                No student records found.

            </td>

        </tr>

        `;

        return;

    }

    function updateReports(){

    document.getElementById("reportStudents").textContent = students.length;

    let java = 0;
    let python = 0;
    let mern = 0;

    students.forEach(function(student){

        if(student.course === "Java Full Stack"){
            java++;
        }

        if(student.course === "Python Full Stack"){
            python++;
        }

        if(student.course === "MERN Stack"){
            mern++;
        }

    });

    document.getElementById("javaCount").textContent = java;
    document.getElementById("pythonCount").textContent = python;
    document.getElementById("mernCount").textContent = mern;

}

    filteredStudents.forEach(function(student,index){

        studentTable.innerHTML += `

        <tr>

            <td>${student.id}</td>

            <td>👤 ${student.name}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>${student.course}</td>

            <td>${student.batch}</td>

            <td>

                <button class="edit-btn" onclick="editStudent(${index})">

                    ✏ Edit

                </button>

                <button class="delete-btn" onclick="deleteStudent(${index})">

                    🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Edit Student
// ===============================

function editStudent(index) {

    const student = students[index];

    document.getElementById("studentId").value = student.id;

    document.getElementById("studentName").value = student.name;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    document.getElementById("course").value = student.course;

    document.getElementById("batch").value = student.batch;

    editIndex = index;

    submitBtn.textContent = "Update Student";

}

// ===============================
// Delete Student
// ===============================

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();

        updateDashboard();

    }

}