function validation() {
  var fname = document.getElementById("firstName").value;
  var lname = document.getElementById("lastName").value;
  var email = document.getElementById("email").value;
  var studentID = document.getElementById("studentID").value;
  var credits = document.getElementById("creditsCompleted").value;
  var department = document.getElementById("department").value;

  var valid = true;

  if (fname == "") {
    document.getElementById("firstNameError").innerHTML =
      "First name must be inserted!";
    valid = false;
  } else {
    document.getElementById("firstNameError").innerHTML = "";
  }

  if (lname == "") {
    document.getElementById("lastNameError").innerHTML =
      "Last name must be inserted!";
    valid = false;
  } else {
    document.getElementById("lastNameError").innerHTML = "";
  }

  if (email == "") {
    document.getElementById("emailError").innerHTML =
      "Please enter your email!";
    valid = false;
  } else if (!email.includes("@student.aiub.edu")) {
    document.getElementById("emailError").innerHTML =
      "Email must contain @student.aiub.edu";
    valid = false;
  } else {
    document.getElementById("emailError").innerHTML = "";
  }

  if (studentID == "") {
    document.getElementById("studentIDError").innerHTML =
      "Student ID is required!";
    valid = false;
  } else if (!studentID.includes("-")) {
    document.getElementById("studentIDError").innerHTML =
      "Student ID must contain '-'";
    valid = false;
  } else {
    document.getElementById("studentIDError").innerHTML = "";
  }

  if (credits == "") {
    document.getElementById("creditsError").innerHTML =
      "Enter completed credits!";
    valid = false;
  } else if (credits < 0 || credits >= 148) {
    document.getElementById("creditsError").innerHTML =
      "Credits must be between 0 and 147";
    valid = false;
  } else {
    document.getElementById("creditsError").innerHTML = "";
  }

  if (department == "") {
    document.getElementById("departmentError").innerHTML =
      "Choose a department!";
    valid = false;
  } else {
    document.getElementById("departmentError").innerHTML = "";
  }

  if (valid) {
    var li = document.createElement("li");

    li.innerHTML =
      fname +
      " " +
      lname +
      " | " +
      studentID +
      " | " +
      email +
      " | " +
      credits +
      " Credits | " +
      department;

    document.querySelector(".registered ul").appendChild(li);

    document.querySelector("form").reset();
  }

  return false;
}
