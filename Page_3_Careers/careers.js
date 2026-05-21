import { db, collection, addDoc, serverTimestamp } from "./firebase-config.js";

const form = document.getElementById("applicationForm");
const submitButton = document.getElementById("submitButton");
const successMessage = document.getElementById("successMessage");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Clear previous system messages and errors
    successMessage.textContent = "";
    errorMessage.textContent = "";
    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const position = form.position.value;
    const experience = form.experience.value;
    const whyHire = form.whyHire.value.trim();
    
    let isValid = true;

    // Validate Full Name
    if (!fullName) {
        showError("fullName", "Name is required");
        isValid = false;
    }

    // Validate Email Address
    if (!email || !validateEmail(email)) {
        showError("email", "Please enter a valid email address");
        isValid = false;
    }

    // Validate Phone Number
    if (!phone || phone.length < 10) {
        showError("phone", "Valid phone number is required (min 10 digits)");
        isValid = false;
    }

    // Validate Dropdown Selection
    if (!position) {
        showError("position", "Please select a professional position");
        isValid = false;
    }   

    // Validate Experience Number
    if (experience === "" || Number(experience) < 0) {
        showError("experience", "Experience cannot be a negative value");
        isValid = false;
    }

    // Validate Text Area Character Limit
    if (!whyHire || whyHire.length < 20) {
        showError("whyHire", "Minimum 20 characters required explaining your fit");
        isValid = false;
    }

    // Stop execution sequence if any constraint failed
    if (!isValid) return;

    // Disable button to prevent multi-write operations
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        await addDoc(collection(db, "applications"), {
            fullName,
            email,
            phone,
            position,
            experience: Number(experience),
            whyHire,
            submittedAt: serverTimestamp()
        });
        
        successMessage.textContent = "Application submitted successfully!";
        form.reset();
    } catch (error) {
        console.error(error);
        errorMessage.textContent = "Failed to submit application. Please try again later.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Application";
    }
});

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}Error`);    
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}