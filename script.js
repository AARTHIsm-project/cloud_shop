// ================================
// GLOBAL VARIABLE
// ================================

let notification = 0;



// ================================
// NOTIFICATION TOGGLE
// ================================

function toggleNotification() {

    let box = document.getElementById("box");

    box.style.display = box.style.display == "block"//show and hide ===> display
        ? "none"
        : "block";//ternary operator 
}



// ================================
// DASHBOARD SHOW
// ================================

function showDashboard() {

    document.getElementById("dashboardSection").style.display = "block";

    document.getElementById("registerSection").style.display = "none";

    document.getElementById("tableSection").style.display = "none";

    document.getElementById("quizSection").style.display = "none";

    document.getElementById("title").innerText = "Dashboard";
    document.getElementById("announcementSection").style.display = "none";
    document.getElementById("faqSection").style.display = "none";
    document.getElementById("newsSection").style.display = "none";

}



// ================================
// STUDENTS SHOW
// ================================

function showStudents() {

    document.getElementById("dashboardSection").style.display = "none";

    document.getElementById("registerSection").style.display = "block";

    document.getElementById("tableSection").style.display = "block";

    document.getElementById("quizSection").style.display = "none";

    document.getElementById("title").innerText = "Students";
    document.getElementById("announcementSection").style.display = "none";
    document.getElementById("faqSection").style.display = "none";
    document.getElementById("newsSection").style.display = "none";

}



// ================================
// UPDATE NOTIFICATION
// ================================

function updateNotification(name, course) {

    notification++;

    document.getElementById("count").innerText = notification;


    let time = new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });


    let sound = document.getElementById("notifySound");

    if (sound) {

        sound.currentTime = 0;

        sound.play();

    }


    let li = document.createElement("li");


    li.innerHTML =

        "✅ " + name + " Registered <br>" +

        "🕒 " + time;


    document.getElementById("notifyList").prepend(li);

}



// ================================
// ADD STUDENT
// ================================

function addStudent() {

    clearError();


    let name = document.getElementById("name");

    let email = document.getElementById("email");

    let phone = document.getElementById("phone");

    let course = document.getElementById("course");

    let date = document.getElementById("date");


    let valid = true;


    if (name.value == "") {

        error(name, "nameError", "Enter your name");

        valid = false;

    }


    if (email.value == "") {

        error(email, "emailError", "Enter email");

        valid = false;

    }


    if (phone.value == "") {

        error(phone, "phoneError", "Enter phone");

        valid = false;

    }


    if (course.value == "") {

        error(course, "courseError", "Select course");

        valid = false;

    }


    if (date.value == "") {

        error(date, "dateError", "Select date");

        valid = false;

    }


    if (!valid) return;


    let table = document.getElementById("table");

    let row = table.insertRow();


    row.insertCell(0).innerText = name.value;

    row.insertCell(1).innerText = email.value;

    row.insertCell(2).innerText = phone.value;

    row.insertCell(3).innerText = course.value;

    row.insertCell(4).innerText = date.value;



    let success = document.getElementById("successMsg");

    success.style.display = "block";


    setTimeout(function () {

        success.style.display = "none";

    }, 3000);



    updateNotification(name.value, course.value);



    name.value = "";

    email.value = "";

    phone.value = "";

    course.value = "";

    date.value = "";

}



// ================================
// ERROR SHOW
// ================================

function error(input, id, msg) {

    input.classList.add("error-border");

    document.getElementById(id).innerText = msg;

}



// ================================
// CLEAR ERROR
// ================================

function clearError() {

    let inputs = document.querySelectorAll("input, select");


    inputs.forEach(function (i) {

        i.classList.remove("error-border");

    });


    document.querySelectorAll(".error").forEach(function (e) {

        e.innerText = "";

    });

}



// ================================
// SEARCH STUDENT
// ================================

function searchStudent() {

    let filter = document.getElementById("search").value.toUpperCase();

    let tr = document.getElementById("table")
        .getElementsByTagName("tr");


    for (let i = 1; i < tr.length; i++) {

        let txt = tr[i].textContent;



        tr[i].style.display =
            txt.toUpperCase().indexOf(filter) > -1
                ? ""
                : "none";

    }

}



// ================================
// WEATHER FUNCTION
// ================================

function getWeather() {

    let city = document.getElementById("cityInput").value;
    // salem

    if (city == "") {// city null or empty check

        alert("Enter city");

        return;// return -> stop function execution

    }


    //1 st fetch api call
    // get lat and lon details based on city name -> geocoding api -> https://geocoding-api.open-meteo.com/v1/search?name=chennai
    fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name=" + city
        // salem -> https://geocoding-api.open-meteo.com/v1/search?name=salem
        //salem lat -> 11.6643 lon -> 78.146


    )
        //

        .then(res => res.json())// geocoding api response -> json format -> js object

        .then(loc => {// loc -variable name 
            // location details -> loc variable -> store geocoding api response
            let lat = loc.results[0].latitude;
            //latvariable =first result latitude details -> loc.results[0].latitude
            // salem lat -> 11.6643

            let lon = loc.results[0].longitude;
            //lon variable =first result longitude details -> loc.results[0].longitude
            // salem lon -> 78.146



            // 2nd fetch api call
            // get weather details based on lat and lon -> weather api -> https://api.open-meteo.com/v1/forecast?latitude=11.6643&longitude=78.146&current_weather=true
            fetch(

                "https://api.open-meteo.com/v1/forecast?latitude=" +

                lat +

                "&longitude=" +

                lon +

                "&current_weather=true"// api call to get weather details based on lat and lon

            )

                .then(res => res.json())// weather details response-> json format -> js object

                .then(data => {
                    //data variable name -> store weather api response



                    let temp = data.current_weather.temperature;
                    //temp variable = current weather temperature details -> data.current_weather.temperature
                    // salem temp -> 28.3

                    let wind = data.current_weather.windspeed;
                    //wind variable = current weather windspeed details -> data.current_weather.windspeed
                    // salem wind -> 10.8
                    let code = data.current_weather.weathercode;
                    //code variable = current weather weathercode details -> data.current_weather.weathercode
                    // salem code -> 3


                    let climate = getClimate(code);
                    //climate variable = getClimate function call with code parameter -> 
                    // get weather condition based on weather code -> getClimate(code)
                    // salem climate -> Cloudy


                    document.getElementById("weatherResult").innerHTML =
                        // weather result -> html format -> js object

                        "⛳" + city + "<br>" +//salem city ->

                        "🌡 Temp : " + temp + " °C<br>" + //salem temp

                        "🌬️ Wind : " + wind + " km/h<br>" +

                        "☁ Climate : " + climate;



                    // Notification

                    notification++;

                    document.getElementById("count").innerText = notification;



                    let li = document.createElement("li");// create element li -> <li></li>



                    li.innerHTML =// inner html -> <li>🌦 Weather : city <br> 🌡 temp °C <br> ☁ climate</li>

                        "🌦 Weather : " + city + "<br>" +

                        "🌡 " + temp + " °C<br>" +

                        "☁ " + climate;



                    document.getElementById("notifyList").prepend(li);
                    //prepend -> add new notification at the top of the list



                    document.getElementById("notifySound").play();

                });

        });

}



// ================================
// WEATHER CODE CONVERT
// ================================

function getClimate(code) {

    if (code == 0) return "Clear Sky";//0 -> clear sky

    if (code <= 3) return "Cloudy";//1-3 -> cloudy

    if (code <= 48) return "Fog";//45-48 -> fog

    if (code <= 67) return "Rain";//51-67 -> rain

    if (code <= 77) return "Snow";//71-77 -> snow

    if (code <= 99) return "Thunderstorm";//95-99 -> thunderstorm


    return "Unknown";

}



// ================================
// TOGGLE WEATHER BOX
// ================================

function toggleWeather(event) {// toggleWeather funcion name -> show and hide weather box

    event.stopPropagation();// stop event propagation -> prevent click event from bubbling up to parent elements


    let box = document.getElementById("weatherBox");


    box.style.display =
        box.style.display == "block"// visible // hide
            ? "none" // hide weather box
            : "block";// ternary operator -> show and hide weather box// if block -> none -> hide // if not block -> block -> show

}



// ================================
// QUIZ SECTION
// ================================

function showQuiz() {

    document.getElementById("dashboardSection").style.display = "none";//  hide dashboard section

    document.getElementById("registerSection").style.display = "none";// hide register section

    document.getElementById("tableSection").style.display = "none";// hide table section

    document.getElementById("quizSection").style.display = "block";// show quiz section

    document.getElementById("title").innerText = "Quiz Test";// change title to quiz test
    document.getElementById("announcementSection").style.display = "none";
    document.getElementById("faqSection").style.display = "none";
    document.getElementById("newsSection").style.display = "none";


    loadQuestion();

}



// ================================
// QUIZ QUESTIONS
// ================================

let quiz = [ // quiz array -> store quiz questions and options

    {
        q: "Which language runs in browser?",
        options: ["Python", "Java", "C", "JavaScript"],
        answer: 3 // automatic indexing -> 0,1,2,3
    },

    {
        q: "CSS used for?",
        options: ["Structure", "Styling", "Logic", "Database"],
        answer: 1
    },

    {
        q: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Tool Machine",
            "Hyperlinks Text",
            "None"
        ],
        answer: 0
    }

];



let quizIndex = 0; // current quiz question index -> start with 0 -> first question

let quizScore = 0; // quiz score -> start with 0 -> no correct answer yet



// ================================
// LOAD QUESTION
// ================================

function loadQuestion() {

    let q = quiz[quizIndex];// get current quiz question based on quizIndex -> quiz[0] -> first question


    document.getElementById("question").innerText = q.q;// display quiz question in html -> question element -> q.q -> current quiz question text


    let html = "";


    q.options.forEach((opt, i) => {

        html +=
            `<div class="option"
            onclick="checkAnswer(${i},this)">
            ${opt}
            </div>`;

    });


    document.getElementById("options").innerHTML = html;

}



// ================================
// CHECK ANSWER
// ================================

function checkAnswer(selected, element) {

    let correct = quiz[quizIndex].answer;


    let options = document.querySelectorAll(".option");


    options.forEach(opt => opt.onclick = null);// disable all options after selecting an answer -> prevent multiple clicks on options



    if (selected == correct) {

        element.classList.add("correct");//correect answer -> css green background -> correct class added to selected option

        quizScore++;// correct answer -> increase quiz score by 1

    }

    else {

        element.classList.add("wrong");// wrong answer -> css red background -> wrong class added to selected option

        options[correct].classList.add("correct");// show correct answer -> css green background -> correct class added to correct option

    }



    document.getElementById("quizScore").innerText =

        "Score : " + quizScore;

}



// ================================
// NEXT QUESTION
// ================================

function nextQuestion() {

    quizIndex++;// move to next quiz question -> increase quizIndex by 1


    if (quizIndex < quiz.length) {// check if there are more questions -> quizIndex < quiz.length -> if true -> load next question

        loadQuestion();

    }

    else {// no more questions -> quiz completed

        document.getElementById("question").innerText =
            "Quiz Completed";


        document.getElementById("options").innerHTML = "";


        document.getElementById("quizScore").innerText =
            "Final Score : " +
            quizScore +
            " / " +
            quiz.length;

    }

}
// ===============================
// LOAD SAVED THEME
// ===============================

window.onload = function () {
    let theme = localStorage.getItem("theme");// check local storage for saved theme -> 
    // localStorage.getItem("theme") -> get saved theme value from local storage

    if (theme == "dark") {
        document.body.classList.add("dark");

        document.getElementById("themeBtn").innerText = "☀";
    }
};


// ===============================
// TOGGLE THEME
// ===============================

function toggleTheme() {
    document.body.classList.toggle("dark");//dark class toggle -> add dark class if not present -> remove dark class if present


    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");

        document.getElementById("themeBtn").innerText = "☀";//light mode icon
    }
    else {
        localStorage.setItem("theme", "light");

        document.getElementById("themeBtn").innerText = "🌙";
    }
}
// ===============================
// ANALYTICS DATA
// ===============================
let analyticsData = {
    students: 150,
    courses: 5,
    revenue: 50000,

    pie: [
        { course: "BCA", value: 1 },
        { course: "BSc", value: 30 },
        { course: "MCA", value: 20 },
        { course: "IT", value: 25 },
        { course: "AIDS", value: 35 }
    ],

    line: [20, 40, 60, 80, 120, 150]
};


// ===============================
// ANIMATE VALUE
// ===============================
function animateValue(id, start, end, duration, prefix = "") {

    let obj = document.getElementById(id);
    let range = end - start;
    let step = range / (duration / 10);
    let current = start;

    let timer = setInterval(() => {

        current += step;
        obj.innerText = prefix + Math.floor(current);

        if (current >= end) {
            obj.innerText = prefix + end;
            clearInterval(timer);
        }

    }, 10);
}


// ===============================
// LOAD ANALYTICS
// ===============================
function loadAnalytics() {

    animateValue("studentsCount", 0, analyticsData.students, 1000);
    animateValue("coursesCount", 0, analyticsData.courses, 1000);
    animateValue("revenueCount", 0, analyticsData.revenue, 1000, "₹");

    loadPieChart();
    loadLineChart();
}


// ===============================
// PIE CHART
// ===============================
function loadPieChart() {

    new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: analyticsData.pie.map(x => x.course),
            datasets: [
                {
                    data: analyticsData.pie.map(x => x.value)
                }
            ]
        }
    });
}


// ===============================
// LINE CHART
// ===============================
function loadLineChart() {

    new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
                {
                    label: "Students Growth",
                    data: analyticsData.line,
                    fill: false
                }
            ]
        }
    });
}


// ===============================
// AUTO UPDATE COUNTERS
// ===============================
setInterval(() => {

    analyticsData.students++;
    analyticsData.revenue += 500;

    document.getElementById("studentsCount").innerText =
        analyticsData.students;

    document.getElementById("revenueCount").innerText =
        "₹" + analyticsData.revenue;

}, 5000);


// ===============================
// LOAD ANALYTICS ON PAGE LOAD
// ===============================
window.addEventListener("load", function () {
    loadAnalytics();
});


// ===============================
// SHOW ANNOUNCEMENT SECTION
// ===============================
function showAnnouncement() {

    let dashboard = document.getElementById("dashboardSection");
    let register = document.getElementById("registerSection");
    let table = document.getElementById("tableSection");
    let quiz = document.getElementById("quizSection");
    let announce = document.getElementById("announcementSection");

    document.getElementById("newsSection").style.display = "none";

    if (dashboard) dashboard.style.display = "none";
    if (register) register.style.display = "none";
    if (table) table.style.display = "none";
    if (quiz) quiz.style.display = "none";
    if (announce) announce.style.display = "block";

    document.getElementById("title").innerText = "Announcement";
}


// ===============================
// PREVIEW ANNOUNCEMENT IMAGE
// ===============================
function previewAnnouncement() {

    let file = document.getElementById("announceImage").files[0];
    let reader = new FileReader();

    reader.onload = function (e) {

        let preview = document.getElementById("announcePreview");
        preview.src = e.target.result;
        preview.style.display = "block";
    };

    reader.readAsDataURL(file);
}


// ===============================
// POST ANNOUNCEMENT
// ===============================
function postAnnouncement() {

    let title = document.getElementById("announceTitle").value;
    let image = document.getElementById("announcePreview").src;

    if (title === "" || image === "") {
        alert("Enter title and image");
        return;
    }

    document.getElementById("announcementDisplay").innerHTML =
        "<h4>" + title + "</h4>" +
        "<img src='" + image + "'>";

    localStorage.setItem("announceTitle", title);
    localStorage.setItem("announceImage", image);

    document.getElementById("announceMsg").innerText =
        "✅ Announcement Posted";

    notification++;
    document.getElementById("count").innerText = notification;

    let li = document.createElement("li");
    li.innerHTML = "📢 New Announcement Posted";

    document.getElementById("notifyList").prepend(li);
    document.getElementById("notifySound").play();
}


// ===============================
// LOAD ANNOUNCEMENT ON PAGE LOAD
// ===============================
window.addEventListener("load", function () {

    let title = localStorage.getItem("announceTitle");
    let image = localStorage.getItem("announceImage");

    if (title && image) {
        document.getElementById("announcementDisplay").innerHTML =
            "<h4>" + title + "</h4>" +
            "<img src='" + image + "'>";
    }
});


// ===============================
// SHOW NEWS SECTION
// ===============================
function showNews() {

    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("tableSection").style.display = "none";
    document.getElementById("quizSection").style.display = "none";
    document.getElementById("announcementSection").style.display = "none";
    document.getElementById("faqSection").style.display = "none";

    document.getElementById("newsSection").style.display = "block";
    document.getElementById("title").innerText = "News Feed";
}


// ===============================
// ADD NEWS
// ===============================
function addNews() {

    let title = document.getElementById("newsTitle").value;
    let desc = document.getElementById("newsDesc").value;
    let file = document.getElementById("newsImage").files[0];

    if (title === "" || desc === "") {
        alert("Enter title and description");
        return;
    }

    let imageURL = file ? URL.createObjectURL(file) : "";

    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
        <h4>${title}</h4>
        <p>${desc}</p>
        <img src="${imageURL}" width="200">
        <br><br>
        <button onclick="deleteNews(this)">Delete</button>
        <hr>
    `;

    document.getElementById("newsList").prepend(div);

    notification++;
    document.getElementById("count").innerText = notification;

    let li = document.createElement("li");
    li.innerText = "📰 New News Posted";

    document.getElementById("notifyList").prepend(li);
    document.getElementById("notifySound").play();

    document.getElementById("newsTitle").value = "";
    document.getElementById("newsDesc").value = "";
    document.getElementById("newsImage").value = "";
}


// ===============================
// DELETE NEWS
// ===============================
function deleteNews(btn) {
    btn.parentElement.remove();
}


// ===============================
// SHOW FAQ
// ===============================
function showFAQ() {

    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("tableSection").style.display = "none";
    document.getElementById("quizSection").style.display = "none";
    document.getElementById("newsSection").style.display = "none";
    document.getElementById("announcementSection").style.display = "none";

    document.getElementById("faqSection").style.display = "block";
    document.getElementById("title").innerText = "FAQ";
}


// ===============================
// TOGGLE FAQ
// ===============================
function toggleFAQ(element) {

    let answer = element.nextElementSibling;

    answer.style.display =
        answer.style.display === "block" // DISPLAY
            ? "none" // HIDE
            : "block";
}


// ===============================
// CHAT BOX TOGGLE
// ===============================
function toggleChatBox() {

    let box = document.getElementById("chatPopup");

    box.style.display =
        box.style.display === "block"// display
            ? "none" // hide
            : "block";
}



// ===============================
// DISPLAY MESSAGE
// ===============================
function displayMsg(msg, type) {

    let body = document.getElementById("chatBody");

    let div = document.createElement("div");// div create

    div.className = "msg " + type;

    div.innerText = msg;

    body.appendChild(div);

    body.scrollTop = body.scrollHeight;
}


// ===============================
// SEND MESSAGE
// ===============================
function sendMessage() {

    let input = document.getElementById("chatInput");
    let msg = input.value.trim();

    if (msg === "") return;

    displayMsg("You: " + msg, "sent");

    input.value = "";
   //bot reply
    setTimeout(() => {

        let reply = getReply(msg);

        displayMsg("Admin: " + reply, "received");

    }, 5000);  /// 0.8 seconds //3000//5000

}

function getReply(msg) {

    msg = msg.toLowerCase();
    //LOCATION
    // LOCATIONn
   // Location

    if (msg.includes("hello"))
        return "Hello 👋 How can I help you?";

    if (msg.includes("course"))
        return "We offer BCA, BSc, MCA and IT courses.";

    if (msg.includes("fees"))
        return "Please contact admin office for fees details.";

    if (msg.includes("weather"))
        return "You can check weather using the weather icon above.";

    if (msg.includes("location"))
        return "Cloud College ,No 232 , 7th street , Gandhi pirivu , Coimbatore -641302";

    if (msg.includes("timing"))
        return "Mon - Sat : 9:00Am to 4:30Pm";
    
    if (msg.includes("thank you"))
        return "Thank You !!";

    return "Sorry, I didn't understand your question.";
}

// ===============================
// ENTER KEY HANDLER
// ===============================
function handleKey(e) {

    if (e.key === "Enter") {

        e.preventDefault();

        sendMessage();

    }

}
