const bookingForm = document.forms["bookingForm"];
const firstName = document.getElementById("first-name");
const lastName = document.querySelector("#last-name");
const email = document.getElementById("email");
const phoneNumber = document.getElementById("number");
const destination = document.getElementById("destination");
const travelDate = document.getElementById("date");
const booking = document.querySelector(".booking");
const submitted = document.querySelector(".submitted");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    firstName.value === "" ||
    lastName.value === "" ||
    email.value === "" ||
    phoneNumber.value === "" ||
    destination.value === "" ||
    travelDate.value === ""
  ) {
    alert("Kindly fill all fields ");
    return;
  }

  booking.style.display = "none";
  submitted.style.display = "block";
});
