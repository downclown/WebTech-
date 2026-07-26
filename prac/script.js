let student = [];

function validation() {
  let fullname = document.getElementById("fullname").value;
  let studentId = document.getElementById("studentId").value;
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value;
  let course = document.getElementById("courses").value;

  let flag = true;

  // Name Validation
  if (fullname == "") {
    document.getElementById("nameError").innerHTML = "Enter Username";
    document.getElementById("nameError").style.color = "red";
    flag = false;
  } else if (fullname.length < 10) {
    document.getElementById("nameError").innerHTML =
      "Must be at least 10 characters!";
    document.getElementById("nameError").style.color = "red";
    flag = false;
  } else {
    document.getElementById("nameError").innerHTML = "";
  }

  // Student ID Validation
  if (studentId.includes("-")) {
    document.getElementById("studentIdError").innerHTML = "";
  } else {
    document.getElementById("studentIdError").innerHTML = "Invalid ID";
    document.getElementById("studentIdError").style.color = "red";
    flag = false;
  }

  // Age Validation
  if (age == "" || age <= 0 || age > 25) {
    document.getElementById("ageError").innerHTML = "Enter valid age!";
    document.getElementById("ageError").style.color = "red";
    flag = false;
  } else {
    document.getElementById("ageError").innerHTML = "";
  }

  // Email Validation
  if (email.includes("aiub.edu")) {
    document.getElementById("emailError").innerHTML = "";
  } else {
    document.getElementById("emailError").innerHTML = "Invalid Email!";
    document.getElementById("emailError").style.color = "red";
    flag = false;
  }

  if (course == "") {
    document.getElementById("courseError").innerHTML = "Select a course";
    document.getElementById("courseError").style.color = "red";
    flag = false;
  } else {
    document.getElementById("courseError").innerHTML = "";
  }

  if (flag) {
    student.push({
      fullname: fullname,
      studentId: studentId,
      age: age,
      email: email,
      course: course,
    });

    displayStudents();

    // Clear the form
    document.getElementById("fullname").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";
    document.getElementById("courses").value = "";
  }

  if (
    fullname == "" &&
    studentId == "" &&
    age == "" &&
    email == "" &&
    course == ""
  ) {
    document.getElementById("courseError").innerHTML = "Fill out the fields!";
    document.getElementById("courseError").style.color = "red";

    // Clear all other error messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("studentIdError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
  }

  return false;
}

function displayStudents() {
  let table = document.getElementById("studentTable");

  table.innerHTML =
    "<tr bgcolor='grey'>" +
    "<th>Name</th>" +
    "<th>ID</th>" +
    "<th>Age</th>" +
    "<th>Email</th>" +
    "<th>Course</th>" +
    "</tr>";

  for (let i = 0; i < student.length; i++) {
    table.innerHTML +=
      "<tr>" +
      "<td>" +
      student[i].fullname +
      "</td>" +
      "<td>" +
      student[i].studentId +
      "</td>" +
      "<td>" +
      student[i].age +
      "</td>" +
      "<td>" +
      student[i].email +
      "</td>" +
      "<td>" +
      student[i].course +
      "</td>" +
      "</tr>";
  }
}
