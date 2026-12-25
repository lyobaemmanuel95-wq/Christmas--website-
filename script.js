/* =====================================
   CHRISTMAS AND NEW YEAR LOVE
   JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {
        navMenu.classList.toggle("active");
    });

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {
            navMenu.classList.remove("active");
        });

    });

}


/* =====================================
   2. STORAGE
===================================== */

let users = JSON.parse(
    localStorage.getItem("cny_users")
) || [];

let advice = JSON.parse(
    localStorage.getItem("cny_advice")
) || [];

let currentUser = JSON.parse(
    localStorage.getItem("cny_session")
) || null;


/* =====================================
   3. SAVE FUNCTIONS
===================================== */

function saveUsers() {

    localStorage.setItem(
        "cny_users",
        JSON.stringify(users)
    );

}


function saveAdvice() {

    localStorage.setItem(
        "cny_advice",
        JSON.stringify(advice)
    );

}


/* =====================================
   4. REGISTER ACCOUNT
===================================== */

const registerForm =
document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
            document.getElementById(
                "registerName"
            ).value.trim();

            const email =
            document.getElementById(
                "registerEmail"
            ).value.trim().toLowerCase();

            const password =
            document.getElementById(
                "registerPassword"
            ).value;

            if (password.length < 8) {

                alert(
                    "Password must contain at least 8 characters."
                );

                return;
            }

            const existingUser = users.find(
                user => user.email === email
            );

            if (existingUser) {

                alert(
                    "This email is already registered."
                );

                return;
            }

            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                password: password

            };

            users.push(newUser);

            saveUsers();

            alert(
                "Account created successfully! You can now login."
            );

            registerForm.reset();

            location.hash = "login";

        }
    );

}


/* =====================================
   5. LOGIN
===================================== */

const loginForm =
document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const email =
            document.getElementById(
                "loginEmail"
            ).value.trim().toLowerCase();

            const password =
            document.getElementById(
                "loginPassword"
            ).value;

            const user = users.find(
                item =>
                item.email === email &&
                item.password === password
            );

            if (!user) {

                alert(
                    "Incorrect email or password."
                );

                return;
            }

            currentUser = {

                id: user.id,

                name: user.name,

                email: user.email

            };

            localStorage.setItem(
                "cny_session",
                JSON.stringify(currentUser)
            );

            alert(
                "Welcome " + user.name + "!"
            );

            loginForm.reset();

            updateUserInterface();

        }
    );

}


/* =====================================
   6. LOGOUT
===================================== */

function logout() {

    currentUser = null;

    localStorage.removeItem(
        "cny_session"
    );

    alert("You have logged out.");

    updateUserInterface();

}


/* =====================================
   7. USER INTERFACE
===================================== */

function updateUserInterface() {

    const loginSection =
    document.getElementById("login");

    const registerSection =
    document.getElementById("register");

    let userStatus =
    document.getElementById("userStatus");

    if (!userStatus) {

        userStatus = document.createElement("div");

        userStatus.id = "userStatus";

        userStatus.style.textAlign = "center";

        userStatus.style.padding = "15px";

        userStatus.style.background = "#e8f5e9";

        const header = document.querySelector("header");

        if (header) {
            header.after(userStatus);
        }

    }

    if (currentUser) {

        if (loginSection) {
            loginSection.style.display = "none";
        }

        if (registerSection) {
            registerSection.style.display = "none";
        }

        userStatus.innerHTML = `
            <h3>Welcome, ${escapeHTML(currentUser.name)}!</h3>
            <p>You are successfully logged in.</p>
            <button onclick="logout()">
                Logout
            </button>
        `;

        userStatus.style.display = "block";

    } else {

        if (loginSection) {
            loginSection.style.display = "block";
        }

        if (registerSection) {
            registerSection.style.display = "block";
        }

        userStatus.style.display = "none";

    }

}


/* =====================================
   8. ADVICE SUBMISSION
===================================== */

const adviceForm =
document.getElementById("adviceForm");

if (adviceForm) {

    adviceForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
            document.getElementById(
                "adviceName"
            ).value.trim();

            const message =
            document.getElementById(
                "adviceMessage"
            ).value.trim();

            if (!name || !message) {

                alert(
                    "Please complete all fields."
                );

                return;
            }

            const newAdvice = {

                id: Date.now(),

                name: name,

                message: message,

                reply: "",

                date: new Date().toLocaleDateString()

            };

            advice.push(newAdvice);

            saveAdvice();

            alert(
                "Thank you! Your advice has been submitted."
            );

            adviceForm.reset();

            displayAdvice();

        }
    );

}


/* =====================================
   9. DISPLAY ADVICE
===================================== */

function escapeHTML(value) {

    return String(value).replace(
        /[&<>"']/g,
        function(character) {

            const entities = {

                "&": "&amp;",

                "<": "&lt;",

                ">": "&gt;",

                '"': "&quot;",

                "'": "&#039;"

            };

            return entities[character];

        }
    );

}


function displayAdvice() {

    const adviceList =
    document.getElementById("adviceList");

    if (!adviceList) return;

    adviceList.innerHTML = "";

    if (advice.length === 0) {

        adviceList.innerHTML =
        "<p>No advice has been submitted yet.</p>";

        return;

    }

    advice.forEach(function(item) {

        const adviceCard =
        document.createElement("div");

        adviceCard.style.background = "#f1f8f3";

        adviceCard.style.padding = "18px";

        adviceCard.style.margin = "15px 0";

        adviceCard.style.borderLeft =
        "5px solid #075b35";

        adviceCard.style.borderRadius = "8px";

        adviceCard.innerHTML = `

            <h4>${escapeHTML(item.name)}</h4>

            <p>${escapeHTML(item.message)}</p>

            <small>${escapeHTML(item.date)}</small>

            ${
                item.reply
                ? `
                    <div style="
                        margin-top:15px;
                        padding:12px;
                        background:#fff;
                        border-left:4px solid #c62828;
                    ">
                        <strong>Admin Reply:</strong>
                        <p>${escapeHTML(item.reply)}</p>
                    </div>
                `
                : `
                    <p><i>Waiting for admin response.</i></p>
                `
            }

        `;

        adviceList.appendChild(adviceCard);

    });

}


/* =====================================
   10. INITIALIZE WEBSITE
===================================== */

displayAdvice();

updateUserInterface();


console.log(
    "Christmas and New Year Love website loaded successfully."
);

// ==============================
// SHARE LOVE PAYMENT SYSTEM
// ==============================

function showPayment(method) {

    const mobile = document.getElementById(
        "mobilePaymentDetails"
    );

    const bank = document.getElementById(
        "bankPaymentDetails"
    );

    mobile.innerHTML = "";
    bank.innerHTML = "";

    // MOBILE MONEY DETAILS

    const paymentDetails = {

        mpesa: {
            name: "M-Pesa",
            number: "+255 796 798 605"
        },

        airtel: {
            name: "Airtel Money",
            number: "+255 692 868 506"
        },

        tigo: {
            name: "Mixx by Yas",
            number: "+255 673 684 901"
        }

    };

    // BANK DETAILS

    if (method === "bank") {

        bank.innerHTML = `
            <h4>Bank Account Details</h4>

            <p>Bank Name: CRDB BANK</p>

            <p>Account Name: Emmanuel Lyoba Sebastian</p>

            <p>Account Number: 10138152125</p>
        `;

        return;
    }

    // DISPLAY MOBILE MONEY DETAILS

    const details = paymentDetails[method];

    if (!details) {
        return;
    }

    mobile.innerHTML = `
        <h4>${details.name}</h4>

        <p>Payment Number:</p>

        <strong>${details.number}</strong>

        <br><br>

        <button type="button"
                onclick="copyPaymentNumber('${details.number}')">
            Copy Payment Number
        </button>
    `;
}
// ==============================
// COPY PAYMENT NUMBER
// ==============================

function copyPaymentNumber(number) {

    navigator.clipboard.writeText(number)

        .then(function() {

            alert("Payment number copied successfully!");

        })

        .catch(function() {

            alert("Please copy manually: " + number);

        });

}
