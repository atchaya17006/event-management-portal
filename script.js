const API_URL = "https://script.google.com/macros/s/AKfycbzRCG74EkRyfy1QzRxtWr6t7ZcCwZEOSQ86lR28ulFKaDI64F8scD4WMD3dyisWFyV2mA/exec";

const events = [
    {
        name: "Web Development Workshop",
        date: "2027-01-15",
        description: "Learn modern web development."
    },
    {
        name: "AI Technology Seminar",
        date: "2027-01-20",
        description: "Explore Artificial Intelligence."
    },
    {
        name: "Coding Competition",
        date: "2027-01-25",
        description: "Show your programming skills."
    }
];

let registrations = [];

function displayEvents() {
    const eventList = document.getElementById("eventList");
    const eventSelect = document.getElementById("eventName");

    eventList.innerHTML = "";
    eventSelect.innerHTML = '<option value="">Select an Event</option>';

    events.forEach(event => {
        eventList.innerHTML += `
            <div class="event-card">
                <h3>${event.name}</h3>
                <p>${event.description}</p>
                <p>Date: ${event.date}</p>
                <button onclick="selectEvent('${event.name}')">Register</button>
            </div>
        `;

        eventSelect.innerHTML += `
            <option value="${event.name}">${event.name}</option>
        `;
    });
}

function selectEvent(name) {
    document.getElementById("eventName").value = name;
    document.getElementById("register").scrollIntoView();
}

// Register and save to Google Sheets
document.getElementById("registrationForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const message = document.getElementById("message");

    const registration = {
        id: "REG" + Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        eventName: document.getElementById("eventName").value,
        dateTime: new Date().toLocaleString()
    };

    message.textContent = "Submitting registration...";

    try {
        await fetch(API_URL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(registration)
        });

        message.textContent =
            "Registration submitted! Your ID: " + registration.id;

        this.reset();

    } catch (error) {
        message.textContent = "Submission failed. Please try again.";
    }
});

// Admin Login - Demo only
function adminLogin() {
    const username = document.getElementById("adminUser").value;
    const password = document.getElementById("adminPass").value;

    if (username === "admin" && password === "admin123") {
        document.getElementById("loginBox").hidden = true;
        document.getElementById("dashboard").hidden = false;
        showDashboard();
    } else {
        document.getElementById("loginMessage").textContent =
            "Invalid username or password.";
    }
}

// Get registrations from Google Sheets
async function showDashboard() {
    const table = document.getElementById("registrationTable");
    const total = document.getElementById("totalCount");

    table.innerHTML = "<tr><td colspan='6'>Loading...</td></tr>";

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        registrations = data.slice(1).map(row => ({
            id: row[0],
            name: row[1],
            email: row[2],
            phone: row[3],
            eventName: row[4],
            dateTime: row[5]
        }));

        total.textContent = "Total Registrations: " + registrations.length;
        table.innerHTML = "";

        registrations.forEach(reg => {
            const tr = document.createElement("tr");

            [reg.id, reg.name, reg.email, reg.phone,
             reg.eventName, reg.dateTime].forEach(value => {
                const td = document.createElement("td");
                td.textContent = value ?? "";
                tr.appendChild(td);
            });

            table.appendChild(tr);
        });

    } catch (error) {
        table.innerHTML =
            "<tr><td colspan='6'>Unable to load registrations.</td></tr>";
    }
}

function logout() {
    document.getElementById("dashboard").hidden = true;
    document.getElementById("loginBox").hidden = false;
    document.getElementById("adminUser").value = "";
    document.getElementById("adminPass").value = "";
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.getElementById("themeBtn").textContent =
        isDark ? "Light Mode" : "Dark Mode";
}

function loadTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeBtn").textContent = "Light Mode";
    }
}

displayEvents();
loadTheme();