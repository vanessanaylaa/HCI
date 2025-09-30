function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const dob = document.getElementById("dob").value;
  const gender = document.getElementById("gender").value;
  const agree = document.getElementById("agree").checked;

  if (name === "") {
    alert("Name must be filled out");
    return false;
  }

  if (email === "") {
    alert("Email must be filled out");
    return false;
  }

  if (dob === "") {
    alert("Date of Birth must be filled out");
    return false;
  }

  if (gender === "") {
    alert("Please select a gender");
    return false;
  }

  if (!agree) {
    alert("You must agree to the terms");
    return false;
  }

  return true;
}
