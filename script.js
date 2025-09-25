const form = document.getElementById("userForm");
const submittedDataDiv = document.getElementById("submittedData");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Bootstrap validation
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  // Display submitted data dynamically
  submittedDataDiv.innerHTML += `
    <p>✅ Name: ${name}<br>✅ Email: ${email}</p>
  `;

  // Reset form
  form.reset();
  form.classList.remove("was-validated");

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById("modalForm"));
  modal.hide();
});
