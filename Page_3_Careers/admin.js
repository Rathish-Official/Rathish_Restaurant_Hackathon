// Test Credentials Comment (Requirement 2):
// Admin Email: rathish@gmail.com
// Admin Password: rathish123@

import { db } from "./firebase-config.js";
// Fixed: Explicitly import firestore query utilities missing from config export
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

const auth = getAuth();

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const dashboard = document.getElementById("dashboard");
const applicationsBody = document.getElementById("applicationsBody");
const applicationsTable = document.getElementById("applicationsTable");
const loadingMessage = document.getElementById("loadingMessage");
const noApplicationsMessage = document.getElementById("noApplicationsMessage");
const logoutBtn = document.getElementById("logoutBtn");

// Handles Form Sign-in pipeline
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value.trim();
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.error(error);
        loginError.textContent = "Invalid email or password";
    }
});

// Logs active credential context out of system
logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Logout Error:", error);
    }
});

// Tracks session auth persistence boundaries automatically (Req 8)
onAuthStateChanged(auth, async (user) => {
    if (user) {
        loginForm.style.display = "none";
        dashboard.style.display = "block";
        await fetchApplications();
    } else {
        loginForm.style.display = "block";
        dashboard.style.display = "none";
        applicationsBody.innerHTML = "";
    }
});

// Query pipeline reading real-time metrics safely from Firestore collection
async function fetchApplications() {
    loadingMessage.style.display = "block";
    noApplicationsMessage.style.display = "none";
    applicationsTable.style.display = "none";
    applicationsBody.innerHTML = "";
    
    try {
        // Requirement 6: Sorted by submittedAt descending order
        const q = query(collection(db, "applications"), orderBy("submittedAt", "desc"));
        const snapshot = await getDocs(q);
        
        loadingMessage.style.display = "none";
        
        if (snapshot.empty) {
            noApplicationsMessage.style.display = "block";
            return;
        }
        
        let index = 1;
        snapshot.forEach((doc) => {
            const data = doc.data();
            const row = document.createElement("tr");
            
            // Format Timestamp string
            let formattedDate = "N/A";
            if (data.submittedAt) {
                formattedDate = data.submittedAt.seconds 
                    ? new Date(data.submittedAt.seconds * 1000).toLocaleString() 
                    : new Date(data.submittedAt).toLocaleString();
            }
            
            row.innerHTML = `
                <td>${index++}</td>
                <td><strong>${escapeHTML(data.fullName)}</strong></td>
                <td>${escapeHTML(data.email)}</td>
                <td>${escapeHTML(data.phone)}</td>
                <td><span class="badge">${escapeHTML(data.position)}</span></td>
                <td>${Number(data.experience)}</td>
                <td class="reason-cell">${escapeHTML(data.whyHire)}</td>
                <td class="date-cell">${formattedDate}</td>
            `;
            applicationsBody.appendChild(row);
        });
        
        applicationsTable.style.display = "table";
    } catch (error) {
        console.error("Error reading collection items: ", error);
        loadingMessage.textContent = "Error loading database stream.";
    }
}

// XSS Prevention Utility
function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[m]);
}