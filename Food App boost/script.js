 const myform = document.getElementById("bookform");

myform.addEventListener("submit", (e) => {
  e.preventDefault();


  let name = document.getElementById("yn").value.trim();
  let phone = document.getElementById("pn").value.trim();
  let email = document.getElementById("em").value.trim();
  let num = document.getElementById("hm").value.trim();
  let book = document.getElementById("booking").value.trim();


  let nerr = document.getElementById("nameerror");
  let perr = document.getElementById("phoneerror");
  let eerr = document.getElementById("emailerror");
  let nuerr = document.getElementById("counterror");
  let berr = document.getElementById("dateerror");


  nerr.textContent = "";
  perr.textContent = "";
  eerr.textContent = "";
  nuerr.textContent = "";
  berr.textContent = "";

  let valid = true;


  if (name === "") {
    nerr.textContent = "Name field is empty";
    valid = false;
  }


  let phonePattern = /^[0-9]{10}$/;
  if (phone === "") {
    perr.textContent = "Phone field is empty";
    valid = false;
  } else if (!phone.match(phonePattern)) {
    perr.textContent = "Enter a valid 10-digit phone number";
    valid = false;
  }


  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    eerr.textContent = "Email field is empty";
    valid = false;
  } else if (!email.match(emailPattern)) {
    eerr.textContent = "Enter a valid email address";
    valid = false;
  }


  if (num === "") {
    nuerr.textContent = "Count field is empty";
    valid = false;
  } else if (isNaN(num) || parseInt(num) <= 1) {
    nuerr.textContent = "Enter a valid number";
    valid = false;
  }


  if (book === "") {
    berr.textContent = "Date field is empty";
    valid = false;
  }


  if (valid) {
    alert("Thank You For Joining With Us ❤️‍🔥");
    console.log(name);
    console.log(phone);
    console.log(email);
    console.log(num);
    console.log(book);
    myform.reset();
  }
});