function toggleDetails(button) {
  const details = button.nextElementSibling;
  if (details.style.display === "block") {
    details.style.display = "none";
    button.textContent = "Show Info";
  } else {
    details.style.display = "block";
    button.textContent = "Hide Info";
  }
}
