function login(){

  document.getElementById(
    "loginScreen"
  ).style.display = "none";

  document.getElementById(
    "website"
  ).style.display = "block";

}// DATEN

let completed =
Number(localStorage.getItem("completed")) || 0;

let dayCount =
Number(localStorage.getItem("dayCount")) || 1;

let xp =
Number(localStorage.getItem("xp")) || 0;

let streak =
Number(localStorage.getItem("streak")) || 0;

// LOGIN

function login(){

  const username =
  document.getElementById("username").value;

  if(username == ""){

    alert("Gib einen Namen ein");

    return;
  }

  localStorage.setItem(
    "username",
    username
  );

  startWebsite(username);

}

// WEBSITE START

function startWebsite(username){

  document.getElementById(
    "loginScreen"
  ).style.display = "none";

  document.getElementById(
    "website"
  ).style.display = "block";

  document.getElementById(
    "playerName"
  ).innerText = username;

  loadTasks();

  updateCharacter();

  updateStreak();

  loadHistory();

  loadWeight();

  loadProfile();

  applyAvatar();

}

// AUTO LOGIN

const savedUser =
localStorage.getItem("username");

if(savedUser){

  startWebsite(savedUser);

}

// LOGOUT

function logout(){

  localStorage.clear();

  location.reload();

}

// PROFILBILD

function changeProfile(event){

  const file =
  event.target.files[0];

  const reader =
  new FileReader();

  reader.onload = function(){

    localStorage.setItem(
      "profile",
      reader.result
    );

    document.getElementById(
      "profilePreview"
    ).src = reader.result;

  }

  reader.readAsDataURL(file);

}

function loadProfile(){

  const saved =
  localStorage.getItem("profile");

  if(saved){

    document.getElementById(
      "profilePreview"
    ).src = saved;

  }

}

// GEWICHT

function saveWeight(){

  const weight =
  document.getElementById(
    "weightInput"
  ).value;

  localStorage.setItem(
    "weight",
    weight
  );

  loadWeight();

}

function loadWeight(){

  const weight =
  localStorage.getItem("weight");

  if(weight){

    document.getElementById(
      "weightText"
    ).innerText =

    "Gewicht: " +
    weight +
    " KG";

  }

}

// TRAININGSTAG

function addDay(){

  dayCount++;

  localStorage.setItem(
    "dayCount",
    dayCount
  );

  loadTasks();

}

// TASK HINZUFÜGEN

function addTask(){

  const input =
  document.getElementById("taskInput");

  const value =
  input.value;

  if(value == ""){

    return;

  }

  const data =
  JSON.parse(
    localStorage.getItem("tasks")
  ) || [];

  data.push({

    text:value,

    checked:false,

    day:dayCount

  });

  localStorage.setItem(
    "tasks",
    JSON.stringify(data)
  );

  input.value = "";

  loadTasks();

  addHistory(
    "Neue Übung hinzugefügt"
  );

}

// TASKS LADEN

function loadTasks(){

  renderDays();

  const data =
  JSON.parse(
    localStorage.getItem("tasks")
  ) || [];

  data.forEach((item,index)=>{

    const days =
    document.querySelectorAll(".day");

    const currentDay =
    days[item.day - 1];

    const task =
    document.createElement("div");

    task.classList.add("task");

    task.innerHTML = `

      <input
      type="checkbox"
      ${item.checked ? "checked" : ""}
      onchange="completeTask(this, ${index})">

      <span>${item.text}</span>

      <span
      class="delete"
      onclick="deleteTask(${index})">

        ✕
      </span>

    `;

    currentDay.appendChild(task);

  });

}

// TRAININGSTAGE ZEICHNEN

function renderDays(){

  const tasks =
  document.getElementById("tasks");

  tasks.innerHTML = "";

  for(let i = 1; i <= dayCount; i++){

    const day =
    document.createElement("div");

    day.classList.add("day");

    day.innerHTML = `

      <div class="day-title">

        Trainingstag ${i}

      </div>

    `;

    tasks.appendChild(day);

  }

}

// TASK LÖSCHEN

function deleteTask(index){

  const data =
  JSON.parse(
    localStorage.getItem("tasks")
  ) || [];

  data.splice(index,1);

  localStorage.setItem(
    "tasks",
    JSON.stringify(data)
  );

  loadTasks();

}

// CHECKBOX

function completeTask(box,index){

  const data =
  JSON.parse(
    localStorage.getItem("tasks")
  ) || [];

  data[index].checked =
  box.checked;

  localStorage.setItem(
    "tasks",
    JSON.stringify(data)
  );

  completed =
  data.filter(task => task.checked)
  .length;

  localStorage.setItem(
    "completed",
    completed
  );

  xp = completed * 20;

  localStorage.setItem(
    "xp",
    xp
  );

  streak++;

  localStorage.setItem(
    "streak",
    streak
  );

  updateCharacter();

  updateStreak();

  addHistory(
    "Training abgeschlossen"
  );

}

// CHARAKTER

function updateCharacter(){

  const progress =
  document.getElementById("progress");

  const level =
  document.getElementById("level");

  const xpText =
  document.getElementById("xp");

  const dashboardLevel =
  document.getElementById("dashboardLevel");

  const taskCount =
  document.getElementById("taskCount");

  const doneCount =
  document.getElementById("doneCount");

  const data =
  JSON.parse(
    localStorage.getItem("tasks")
  ) || [];

  taskCount.innerText =
  data.length;

  doneCount.innerText =
  completed;

  let currentLevel =

  Math.floor(xp / 100) + 1;

  if(completed >= 2){
document.getElementById(
  "body"
).style.transform =

"scale(1.1)";
    showAchievement(
      "Erste Transformation!"
    );

  }

  if(completed >= 5){
document.getElementById(
  "body"
).style.transform =

"scale(1.25)";

document.querySelectorAll(".arm")
.forEach(arm=>{

  arm.style.width = "30px";

})
    showAchievement(
      "Muscle Beast!"
    );

  }

  level.innerText =
  currentLevel;

  dashboardLevel.innerText =
  currentLevel;

  xpText.innerText =
  xp;

  let progressValue =
  (completed / 5) * 100;

  if(progressValue > 100){

    progressValue = 100;

  }

  progress.style.width =
  progressValue + "%";

}

// STREAK

function updateStreak(){

  const streakText =
  document.getElementById("streak");

  streakText.innerText =
  streak;

}

// HISTORY

function addHistory(text){

  const history =
  JSON.parse(
    localStorage.getItem("history")
  ) || [];

  const date =
  new Date();

  const fullDate =

    date.toLocaleDateString()
    + " - " +
    date.toLocaleTimeString();

  history.push(

    fullDate +
    " → " +
    text

  );

  localStorage.setItem(

    "history",

    JSON.stringify(history)

  );

  loadHistory();

}

function loadHistory(){

  const historyList =
  document.getElementById(
    "historyList"
  );

  historyList.innerHTML = "";

  const history =
  JSON.parse(
    localStorage.getItem("history")
  ) || [];

  history.reverse().forEach(item=>{

    const div =
    document.createElement("div");

    div.classList.add(
      "history-item"
    );

    div.innerText =
    item;

    historyList.appendChild(div);

  });

}

// ACHIEVEMENT

function showAchievement(text){

  const achievement =
  document.getElementById(
    "achievement"
  );

  achievement.innerText =
  "🏆 " + text;

  achievement.style.opacity =
  "1";

  setTimeout(()=>{

    achievement.style.opacity =
    "0";

  },3000);

}

// AVATAR

function saveAvatar(){

  const hair =
  document.getElementById(
    "hair"
  ).value;

  const shirt =
  document.getElementById(
    "shirtColor"
  ).value;

  const skin =
  document.getElementById(
    "skinColor"
  ).value;

  localStorage.setItem(
    "hair",
    hair
  );

  localStorage.setItem(
    "shirt",
    shirt
  );

  localStorage.setItem(
    "skin",
    skin
  );

  applyAvatar();

}

function applyAvatar(){

  const shirt =
  localStorage.getItem(
    "shirt"
  );

  const skin =
  localStorage.getItem(
    "skin"
  );

  const hair =
  localStorage.getItem(
    "hair"
  );

  document.getElementById(
    "body"
  ).style.background = shirt;

  document.getElementById(
    "head"
  ).style.background = skin;

  document.querySelectorAll(".arm")
  .forEach(arm=>{

    arm.style.background = skin;

  });

  if(hair == "long"){

    document.getElementById(
      "hairStyle"
    ).style.height = "40px";

  }else{

    document.getElementById(
      "hairStyle"
    ).style.height = "25px";

  }

}