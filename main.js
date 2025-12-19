document.addEventListener("DOMContentLoaded", function () {

  // Student array
  const students = [];

  // DOM elements
  const form = document.getElementById("studentForm");
  const nameInput = document.getElementById("studentName");
  const gradeInput = document.getElementById("studentGrade");
  const studentTable = document.getElementById("studentTable");
  const averageGrade = document.getElementById("averageGrade");

  // Load students from localStorage
  loadFromLocalStorage();

  // Add student
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const grade = Number(gradeInput.value);

    if (name === "") {
      alert("Student name cannot be empty");
      return;
    }

    if (isNaN(grade) || grade < 0 || grade > 100) {
      alert("Grade must be a number between 0 and 100");
      return;
    }

    const student = { id: Date.now(), name, grade };
    students.push(student);

    saveToLocalStorage();
    renderStudents();
    updateAverage();
    form.reset();
  });

  // Render students
  function renderStudents() {
    studentTable.innerHTML = "";
    const avg = calculateAverage();

    students.forEach((student) => {
      const row = document.createElement("tr");

      if (student.grade > avg) {
        row.classList.add("above-average");
      }

      const nameCell = document.createElement("td");
      nameCell.textContent = student.name;

      const gradeCell = document.createElement("td");
      gradeCell.textContent = student.grade;

      const actionCell = document.createElement("td");
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("remove-btn");
      deleteBtn.dataset.id = student.id;

      actionCell.appendChild(deleteBtn);

      row.appendChild(nameCell);
      row.appendChild(gradeCell);
      row.appendChild(actionCell);

      studentTable.appendChild(row);
    });
  }

  // Event delegation for Delete buttons
  studentTable.addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-btn")) {
      const id = Number(e.target.dataset.id);
      deleteStudent(id);
    }
  });

  // Delete student
  function deleteStudent(id) {
    const index = students.findIndex((s) => s.id === id);
    if (index !== -1) {
      students.splice(index, 1);
      saveToLocalStorage();
      renderStudents();
      updateAverage();
    }
  }

  // Calculate average
  function calculateAverage() {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, s) => sum + s.grade, 0);
    return total / students.length;
  }

  // Update average display
  function updateAverage() {
    averageGrade.textContent = calculateAverage().toFixed(2);
  }

  // Save to localStorage
  function saveToLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
  }

  // Load from localStorage
  function loadFromLocalStorage() {
    const stored = localStorage.getItem("students");
    if (stored) {
      students.push(...JSON.parse(stored));
      renderStudents();
      updateAverage();
    }
  }

});
