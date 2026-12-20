const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const applyForm = document.getElementById("applyForm");
const fieldSelect = document.getElementById("field");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});

document.querySelectorAll(".card-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    fieldSelect.value = button.getAttribute("data-role");
    document.getElementById("apply").scrollIntoView({ behavior: "smooth" });
  });
});

applyForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selectedRole = fieldSelect.value;
  const portfolioLink = document.getElementById("portfolioLink").value.trim();
  const message = document.getElementById("msg").value.trim();

  const body =
    "Name: " + fullName +
    "\nEmail: " + email +
    "\nPhone: " + phone +
    "\nRole: " + selectedRole +
    (portfolioLink ? "\nPortfolio / GitHub: " + portfolioLink : "") +
    "\n\n" + message;

    const toEmail = "tayyabjamaliii911" + "@" + "gmail.com";
  window.location.href =
    "mailto:" + toEmail +
    "?subject=" + encodeURIComponent("Application - " + selectedRole) +
    "&body=" + encodeURIComponent(body);

});
