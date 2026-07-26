function validation() {
  // Get values
  let fullname = document.getElementById("fullname").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let studentId = document.getElementById("studentId").value.trim();
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value.trim();
  let dob = document.getElementById("dob").value;
  let male = document.getElementById("male");
  let female = document.getElementById("female");
  let html = document.getElementById("html");
  let css = document.getElementById("css");
  let js = document.getElementById("js");
  let course = document.getElementById("courses").value;
  let photo = document.getElementById("photo");

  // Clear previous errors
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("passwordError").innerHTML = "";
  document.getElementById("confirmPasswordError").innerHTML = "";
  document.getElementById("studentIdError").innerHTML = "";
  document.getElementById("ageError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("dobError").innerHTML = "";
  document.getElementById("genderError").innerHTML = "";
  document.getElementById("skillError").innerHTML = "";
  document.getElementById("courseError").innerHTML = "";
  document.getElementById("photoError").innerHTML = "";

  let valid = true;

  // Full Name
  let nameRegex = /^[A-Za-z ]+$/;
  if (fullname == "") {
    document.getElementById("nameError").innerHTML = "Full name is required.";
    valid = false;
  } else if (!nameRegex.test(fullname)) {
    document.getElementById("nameError").innerHTML =
      "Only letters and spaces allowed.";
    valid = false;
  }

  // Password
  let passRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

  if (password == "") {
    document.getElementById("passwordError").innerHTML =
      "Password is required.";
    valid = false;
  } else if (!passRegex.test(password)) {
    document.getElementById("passwordError").innerHTML =
      "Minimum 8 characters with uppercase, lowercase, number and special character.";
    valid = false;
  }

  // Confirm Password
  if (confirmPassword == "") {
    document.getElementById("confirmPasswordError").innerHTML =
      "Confirm your password.";
    valid = false;
  } else if (password != confirmPassword) {
    document.getElementById("confirmPasswordError").innerHTML =
      "Passwords do not match.";
    valid = false;
  }

  // Student ID
  let idRegex = /^\d{2}-\d{5}-\d$/;

  if (studentId == "") {
    document.getElementById("studentIdError").innerHTML =
      "Student ID is required.";
    valid = false;
  } else if (!idRegex.test(studentId)) {
    document.getElementById("studentIdError").innerHTML = "Format: XX-XXXXX-X";
    valid = false;
  }

  // Age
  if (age == "") {
    document.getElementById("ageError").innerHTML = "Age is required.";
    valid = false;
  } else if (age < 18 || age > 100) {
    document.getElementById("ageError").innerHTML =
      "Age must be between 18 and 100.";
    valid = false;
  }

  // Email
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email == "") {
    document.getElementById("emailError").innerHTML = "Email is required.";
    valid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("emailError").innerHTML = "Invalid email.";
    valid = false;
  }

  // DOB
  if (dob == "") {
    document.getElementById("dobError").innerHTML =
      "Date of birth is required.";
    valid = false;
  } else {
    let birth = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birth.getFullYear();

    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() == birth.getMonth() &&
        today.getDate() < birth.getDate())
    ) {
      years--;
    }

    if (years < 18) {
      document.getElementById("dobError").innerHTML =
        "Must be at least 18 years old.";
      valid = false;
    }
  }

  // Gender
  if (!male.checked && !female.checked) {
    document.getElementById("genderError").innerHTML = "Select a gender.";
    valid = false;
  }

  // Skills
  if (!html.checked && !css.checked && !js.checked) {
    document.getElementById("skillError").innerHTML =
      "Select at least one skill.";
    valid = false;
  }

  // Course
  if (course == "") {
    document.getElementById("courseError").innerHTML = "Select a course.";
    valid = false;
  }

  // Photo
  if (photo.files.length == 0) {
    document.getElementById("photoError").innerHTML =
      "Upload a profile picture.";
    valid = false;
  } else {
    let file = photo.files[0];

    if (!file.type.startsWith("image/")) {
      document.getElementById("photoError").innerHTML =
        "Only image files are allowed.";
      valid = false;
    }
  }

  // Add to table
  if (valid) {
    let gender = male.checked ? "Male" : "Female";

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = fullname;
    row.insertCell(1).innerHTML = studentId;
    row.insertCell(2).innerHTML = age;
    row.insertCell(3).innerHTML = email;
    row.insertCell(4).innerHTML = gender;
    row.insertCell(5).innerHTML =
      document.getElementById("courses").options[
        document.getElementById("courses").selectedIndex
      ].text;

    alert("Registration Successful!");

    document.querySelector("form").reset();
  }

  return false;
}
