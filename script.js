// ==========================================
// 1. FIREBASE SETUP (Top of the file)
// ==========================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abcdef"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================================
// 2. STUDENT DASHBOARD LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log("Student Dashboard Script Initialized");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // --- 1. NAVIGATION: ACTIVE STATE ---
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        if (btn.getAttribute('href') === currentPage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // --- 2. FIREBOARD DATA LOADING (Specifically for rank.html) ---
    if (currentPage === "rank.html") {
        loadRankings();
    }

    async function loadRankings() {
        const rankContainer = document.querySelector('.main-card'); // Where the list goes
        const q = query(collection(db, "scores"), where("score", ">", 0));
        
        try {
            const querySnapshot = await getDocs(q);
            // Optional: Clear placeholder content before loading real data
            // rankContainer.innerHTML = '<h2>Top Students</h2>'; 

            querySnapshot.forEach((doc) => {
                const data = doc.data();
                console.log(`${data.studentName}: ${data.score}`);

                // Logic to inject <div> into your HTML Rank page
                const rankItem = document.createElement('div');
                rankItem.className = 'leaderboard-item';
                rankItem.innerHTML = `
                    <span class="student-name">${data.studentName}</span>
                    <span class="student-score">${data.score} pts</span>
                `;
                rankContainer.appendChild(rankItem);
            });
        } catch (error) {
            console.error("Error loading rankings: ", error);
        }
    }

    // --- 3. QUIZ LOGIC (For quiz.html) ---
    const submitQuizBtn = document.querySelector('.submit-quiz');
    if (submitQuizBtn) {
        submitQuizBtn.addEventListener('click', () => {
            const selectedOption = document.querySelector('input[name="q1"]:checked');
            if (!selectedOption) {
                alert("Please select an answer before submitting!");
                return;
            }
            const isCorrect = selectedOption.parentElement.textContent.includes("Mars") || 
                              selectedOption.parentElement.textContent.includes("H2O");
            alert(isCorrect ? "Correct! Saving..." : "Incorrect! Saving...");
            window.location.href = "results.html";
        });
    }

    // --- 4. LOGOUT LOGIC ---
    const confirmLogoutBtn = document.querySelector('.confirm-btn');
    if (confirmLogoutBtn) {
        confirmLogoutBtn.addEventListener('click', () => {
            alert("You have been successfully logged out.");
            window.location.href = "login.html"; 
        });
    }
});