function enrollNow() {
  alert("🎉 Thank you for showing interest! Our team will contact you soon.");
}

function submitForm(event) {
  event.preventDefault();
  document.getElementById("form-response").innerText =
    "✅ Thank you! We received your message.";
}
