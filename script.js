let currentDate = new Date();

let events = JSON.parse(localStorage.getItem("events")) || [];

function displayCalendar() {

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    let firstDay = new Date(year, month, 1).getDay();
    let totalDays = new Date(year, month + 1, 0).getDate();

    document.getElementById("monthYear").innerText =
        currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric"
        });

    let dates = document.getElementById("dates");
    dates.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        dates.innerHTML += "<div></div>";
    }

    for (let day = 1; day <= totalDays; day++) {

        let dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        let today = new Date();

        let isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

        let dayEvents = events.filter(
            event => event.date === dateString
        );

        let eventHTML = "";

        dayEvents.forEach(event => {
            eventHTML +=
                `<span class="event-dot">${event.title}</span>`;
        });

        dates.innerHTML += `
            <div class="date ${isToday ? "today" : ""}"
                 onclick="selectDate('${dateString}')">

                <strong>${day}</strong>
                ${eventHTML}

            </div>
        `;
    }
}

function changeMonth(value) {

    currentDate.setMonth(
        currentDate.getMonth() + value
    );

    displayCalendar();
}

function selectDate(date) {

    document.getElementById("eventDate").value = date;

    document.getElementById("eventTitle").focus();
}

function addEvent() {

    let date = document.getElementById("eventDate").value;
    let title = document.getElementById("eventTitle").value;
    let time = document.getElementById("eventTime").value;
    let description =
        document.getElementById("eventDescription").value;

    if (date === "" || title.trim() === "") {
        alert("Please enter a date and event name!");
        return;
    }

    let event = {
        id: Date.now(),
        date: date,
        title: title,
        time: time,
        description: description
    };

    events.push(event);

    localStorage.setItem("events", JSON.stringify(events));

    document.getElementById("eventTitle").value = "";
    document.getElementById("eventTime").value = "";
    document.getElementById("eventDescription").value = "";

    displayCalendar();
    displayEvents();

    alert("Event added successfully!");
}

function displayEvents() {

    let list = document.getElementById("eventList");

    list.innerHTML = "";

    events.forEach((event) => {

        list.innerHTML += `
            <div class="event-item">

                <h3>${event.title}</h3>

                <p>Date: ${event.date}</p>

                <p>Time: ${event.time || "Not specified"}</p>

                <p>${event.description}</p>

                <button onclick="deleteEvent(${event.id})">
                    Delete
                </button>

            </div>
        `;
    });
}

function deleteEvent(id) {

    events = events.filter(event => event.id !== id);

    localStorage.setItem("events", JSON.stringify(events));

    displayCalendar();
    displayEvents();
}

displayCalendar();
displayEvents();