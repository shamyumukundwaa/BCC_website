document.addEventListener("DOMContentLoaded", () => {
  
  const statusTextElement = document.getElementById("status-text");
  const statusAlertContainer = document.getElementById("intake-status-alert");

  setTimeout(() => {
    if (statusTextElement && statusAlertContainer) {
      statusTextElement.textContent =
        "Registration Active: Online & Physical Cohorts Open.";

      statusAlertContainer.classList.remove("bg-amber-50", "border-amber-200");
      statusAlertContainer.classList.add("bg-emerald-50", "border-emerald-200");

      statusTextElement.classList.remove("text-amber-800");
      statusTextElement.classList.add("text-emerald-800");
    }
  }, 2000); 

  
  const registrationForm = document.getElementById("registration-form");

  if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault(); 

     
      const studentName = document.getElementById("student-name").value;
      const studentPhone = document.getElementById("student-phone").value;
      const selectedTrack = document.getElementById("location-track").value;

    
      alert(
        `Application Submitted Successfully!\n\nName: ${studentName}\nPhone: ${studentPhone}\nTrack Code: ${selectedTrack}\n\nOur team will review your application shortly.`,
      );

      registrationForm.reset();
    });
  }
});
