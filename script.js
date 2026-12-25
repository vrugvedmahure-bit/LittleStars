// Little Stars startup storage settings
const STORAGE_KEY = "littleStarsProfiles";
const ACTIVE_KEY = "littleStarsActiveChild";
let profiles = [];
let activeChildId = null;
let currentActivity = "";
let currentItemIndex = 0;
let stars = 0;

const activities = {
  alphabet: {
    title: "ABC Adventure",
    items: [
      ["A", "A is for Apple 🍎", "The letter A starts the word Apple."],
      ["B", "B is for Ball ⚽", "The letter B starts the word Ball."],
      ["C", "C is for Cat 🐱", "The letter C starts the word Cat."],
      ["D", "D is for Dog 🐶", "The letter D starts the word Dog."],
      ["E", "E is for Elephant 🐘", "The letter E starts the word Elephant."],
      ["F", "F is for Fish 🐟", "The letter F starts the word Fish."]
    ]
  },
  numbers: {
    title: "Number World",
    items: [
      ["1️⃣", "One", "There is one shining sun."],
      ["2️⃣", "Two", "We have two eyes."],
      ["3️⃣", "Three", "A triangle has three sides."],
      ["4️⃣", "Four", "A chair often has four legs."],
      ["5️⃣", "Five", "We have five fingers on one hand."],
      ["6️⃣", "Six", "Let's count to six!"]
    ]
  },
  rhymes: {
    title: "Rhyme Time",
    items: [
      ["🌟", "The Sleepy Little Star", "A sleepy star peeks out at night,\nIt winks and twinkles oh so bright.\nThe moon says, ‘Hello, little friend!’\nAnd sends sweet dreams that never end."],
      ["🐸", "The Bouncy Frog", "A little frog sat on a log,\nThen gave a hop — boing! said the frog.\nHe splashed his toes into the stream,\nAnd watched a dragonfly gleam."],
      ["☀️", "Good Morning, Sun", "Good morning, sun, hello to you,\nThe sky is bright and painted blue.\nWake up, flowers, stretch up tall,\nA brand-new day is here for all."],
      ["🐝", "Busy Little Bee", "A busy bee goes buzz, buzz, buzz,\nPast the flowers where the petals fuzz.\nShe visits blooms from red to blue,\nThen flies back home when day is through."],
      ["🚂", "The Little Train", "Chugga-chugga down the track,\nThe little train goes clickety-clack.\nPast the hills and trees so green,\nThe happiest ride you’ve ever seen."],
      ["🌧️", "Pitter-Patter Rain", "Pitter-patter, raindrops fall,\nTiny tap-taps on the wall.\nThen the clouds all drift away,\nAnd a rainbow comes to play."],
      ["🐢", "Tilly the Turtle", "Tilly turtle takes her time,\nStep by step, she feels just fine.\nShe waves hello beside the sea,\n‘Slow and steady works for me!’"],
      ["🎈", "A Balloon for You", "A little balloon floats up so high,\nA tiny dot against the sky.\nHold the string and watch it sway,\nA happy colour in your day."]
    ]
  },
  maths: {
    title: "Little Maths",
    items: [
      ["➕", "1 + 1 = 2", "One apple plus one apple makes two apples."],
      ["➕", "2 + 1 = 3", "Two balloons plus one balloon makes three."],
      ["➖", "3 - 1 = 2", "Three stars minus one star leaves two."],
      ["➖", "4 - 2 = 2", "Four toys minus two toys leaves two."]
    ]
  },
  games: {
    title: "Learning Games",
    items: [
      ["🐶", "Find the Dog", "Can you spot the dog? A dog says woof!"],
      ["🍎", "Find the Apple", "An apple is a fruit. Can you say apple?"],
      ["⭐", "Find the Star", "Stars shine brightly in the night sky."]
    ]
  },
  stories: {
    title: "Story Garden",
    items: [
      ["🐰", "Milo Finds a Friend", "Milo the rabbit loved exploring the garden. One morning, he heard a tiny peep near a sunflower. A little yellow chick was looking for its family. Milo asked, ‘Would you like some help?’ Together they followed the soft clucking sound. Soon they found the chick’s mother hen. The chick chirped happily and snuggled close. Milo waved goodbye and learned that helping a friend can make a day brighter."],
      ["🐢", "Tara and the Tiny Seed", "Tara the turtle found a tiny seed beside her favourite tree. She made a little hole, tucked the seed inside, and covered it with soft soil. Each day she gave it a little water. At first, nothing seemed to happen. Tara kept caring for it patiently. One sunny morning, a green shoot appeared. Days passed, and it grew into a lovely flower. Tara smiled: small things can grow when we care for them."],
      ["🦊", "Fox Shares the Berries", "Finn the fox found a bush full of sweet berries. He picked a small basket and hurried home. On the path, he met a squirrel who had not found breakfast. Finn thought for a moment, then shared half his berries. Soon a little bird joined them too. They sat beneath a shady tree and enjoyed the fruit together. Finn discovered that food tastes even sweeter when everyone gets to share."],
      ["🐘", "Ellie’s Big Splash", "Ellie the young elephant wanted to learn how to make a big splash. She filled her trunk with water and tried, but only made a tiny sprinkle. Her friend Gopi showed her how to lift her trunk gently. Ellie tried again — splash! Water sparkled in the sunshine. The friends laughed and took turns making little fountains. Ellie learned that practising and learning together can make a tricky thing fun."],
      ["🦋", "The Butterfly’s Garden", "Bella the butterfly flew over a quiet garden. She saw that the flowers were drooping because the soil was dry. A kind child named Asha came with a little watering can. She watered the plants carefully. Soon the flowers lifted their heads, and the garden looked colourful again. Bella fluttered from bloom to bloom. She thanked Asha with a happy dance and learned that caring for nature helps every little creature."],
      ["🐻", "Benny’s Bedtime Moon", "Benny the bear was not ready for bedtime. He looked out of his window and saw the moon shining softly. ‘The moon is getting ready to sleep too,’ said Mama Bear. Benny put away his toys, brushed his teeth, and chose a favourite book. Mama read a gentle story while the stars twinkled outside. Benny yawned, snuggled under his blanket, and whispered goodnight to the moon. Soon he was dreaming peacefully."]
    ]
  },
  art: {
    title: "Colours & Art",
    items: [
      ["🔴", "Red", "A strawberry is red."],
      ["🔵", "Blue", "The sky can look blue."],
      ["🟡", "Yellow", "The sun looks bright and yellow."],
      ["🟢", "Green", "Leaves are often green."],
      ["🟣", "Purple", "Grapes can be purple."]
    ]
  },
  animals: {
    title: "Animal Kingdom",
    items: [
      ["🦁", "Lion", "The lion is a big wild cat. It can roar."],
      ["🐘", "Elephant", "The elephant has a long trunk."],
      ["🐧", "Penguin", "Penguins are birds that cannot fly."],
      ["🐬", "Dolphin", "Dolphins live in water."],
      ["🦒", "Giraffe", "The giraffe has a very long neck."]
    ]
  }
};


const $ = id => document.getElementById(id);
const PLAN_NAMES = {
  "1": "Tiny Explorer",
  "2": "Little Learner",
  "3": "Smart Explorer",
  "4": "Super Learner",
  "5": "Complete Learning"
};

function loadStoredProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    profiles = Array.isArray(saved) ? saved : [];
  } catch (error) {
    profiles = [];
  }
  activeChildId = localStorage.getItem(ACTIVE_KEY);
}

function saveProfiles() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

function getActiveChild() {
  return profiles.find(profile => profile.id === activeChildId) || null;
}

function calculateAge(dateString) {
  if (!dateString) return NaN;
  const birth = new Date(dateString + "T00:00:00");
  if (Number.isNaN(birth.getTime()) || birth > new Date()) return NaN;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
  return age;
}

function recommendedPlan(age) {
  return PLAN_NAMES[String(age)] || "Choose a plan";
}

function showScreen(screenId) {
  ["profileScreen", "homeScreen", "activityScreen", "parentScreen"].forEach(id => {
    const element = $(id);
    if (element) element.hidden = id !== screenId;
  });
}

function showMessage(message) {
  const box = $("messageBox");
  if (!box) return;
  box.textContent = message;
  box.hidden = false;
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => { box.hidden = true; }, 3000);
}

function applyTheme(theme) {
  const validThemes = ["lavender", "blue", "pink", "yellow", "green"];
  document.body.className = "theme-" + (validThemes.includes(theme) ? theme : "lavender");
}

function updateAgeFromBirthday() {
  const birthday = $("childBirthday").value;
  if (!birthday) {
    $("childAge").value = "";
    $("planRecommendation").textContent = "Choose a date of birth to see a recommended learning plan.";
    return;
  }
  const age = calculateAge(birthday);
  $("childAge").value = Number.isFinite(age) ? age : "";
  $("planRecommendation").textContent = age >= 1 && age <= 5
    ? "Recommended: " + recommendedPlan(age)
    : "Please enter a date of birth for a child aged 1–5.";
  if (age >= 1 && age <= 5 && !$("learningPlan").value) {
    $("learningPlan").value = String(age);
  }
}

function openProfileForm(profile = null) {
  $("profileForm").reset();
  window.editingChildId = profile ? profile.id : null;
  if (profile) {
    $("childName").value = profile.name;
    $("childGender").value = profile.gender || "";
    $("childBirthday").value = profile.birthday;
    $("childAge").value = profile.age;
    $("learningPlan").value = String(profile.plan);
    $("childTheme").value = profile.theme || "lavender";
  }
  updateAgeFromBirthday();
  showScreen("profileScreen");
}

function createOrUpdateProfile(event) {
  event.preventDefault();
  const name = $("childName").value.trim();
  const gender = $("childGender").value;
  const birthday = $("childBirthday").value;
  const age = calculateAge(birthday);
  if (!name || !gender || !birthday || !Number.isFinite(age) || age < 1 || age > 5) {
    showMessage("Please enter the child's name, choose a gender, and enter a valid birthday for ages 1–5.");
    return;
  }
  const plan = $("learningPlan").value || String(age);
  const theme = $("childTheme").value || "lavender";
  let profile = window.editingChildId
    ? profiles.find(item => item.id === window.editingChildId)
    : null;

  if (profile) {
    Object.assign(profile, { name, gender, birthday, age, plan, theme });
  } else {
    profile = { id: String(Date.now()), name, gender, birthday, age, plan, theme, stars: 0 };
    profiles.push(profile);
  }
  activeChildId = profile.id;
  localStorage.setItem(ACTIVE_KEY, activeChildId);
  window.editingChildId = null;
  saveProfiles();
  if (profileReturnScreen === "parentScreen") {
    originalOpenParentScreen();
    const active = getActiveChild();
    if (active) { showPlanFeatures(active.plan, "parentPlanFeatures"); showThemePreview(active.theme || "lavender", "parentThemePreview"); }
    profileReturnScreen = "homeScreen";
  } else {
    loadHome();
  }
}

function loadHome() {
  const child = getActiveChild();
  if (!child) {
    openProfileForm();
    return;
  }
  applyTheme(child.theme);
  $("welcomeMessage").textContent = "Hello, " + child.name + "! 🌟";
  $("welcomeSubtitle").textContent = "Let's learn and play today!";
  $("childAgeBadge").textContent = "Age " + child.age;
  $("childPlanBadge").textContent = PLAN_NAMES[String(child.plan)] || child.plan;
  $("starCounter").textContent = "⭐ " + (child.stars || 0);
  stars = child.stars || 0;
  const today = new Date();
  const birthday = new Date(child.birthday + "T00:00:00");
  $("birthdayBanner").hidden = today.getMonth() !== birthday.getMonth() || today.getDate() !== birthday.getDate();
  $("currentYear").textContent = today.getFullYear();
  showScreen("homeScreen");
}

function openActivity(activityName) {
  if (!activities[activityName]) return;
  currentActivity = activityName;
  currentItemIndex = 0;
  $("activityHeading").textContent = activities[activityName].title;
  showScreen("activityScreen");
  displayActivityItem();
}

function displayActivityItem() {
  const activity = activities[currentActivity];
  if (!activity) return;
  const item = activity.items[currentItemIndex];
  $("learningEmoji").textContent = item[0];
  $("learningTitle").textContent = item[1];
  $("learningDescription").textContent = item[2];
  $("starCounter").textContent = "⭐ " + stars;
  $("previousBtn").disabled = currentItemIndex === 0;
  $("nextBtn").disabled = currentItemIndex === activity.items.length - 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function nextItem() {
  const activity = activities[currentActivity];
  if (!activity || currentItemIndex >= activity.items.length - 1) return;
  currentItemIndex++;
  const child = getActiveChild();
  if (child) {
    child.stars = (child.stars || 0) + 1;
    stars = child.stars;
    saveProfiles();
  }
  displayActivityItem();
}

function previousItem() {
  if (currentItemIndex <= 0) return;
  currentItemIndex--;
  displayActivityItem();
}

function speakCurrentItem() {
  if (!("speechSynthesis" in window)) {
    showMessage("Speech is not supported in this browser.");
    return;
  }
  const item = activities[currentActivity].items[currentItemIndex];
  const utterance = new SpeechSynthesisUtterance(item[1] + ". " + item[2]);
  utterance.rate = 0.85;
  utterance.pitch = 1.1;
  utterance.lang = "en-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function renderProfileList() {
  const list = $("profileList");
  list.replaceChildren();
  profiles.forEach(profile => {
    const row = document.createElement("div");
    row.className = "profile-item";
    const details = document.createElement("p");
    details.textContent = profile.name + " · Age " + profile.age +
      (profile.id === activeChildId ? " · Currently selected" : "");
    const actions = document.createElement("div");
    actions.className = "profile-actions";
    const makeButton = (label, action, extraClass = "") => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      if (extraClass) button.className = extraClass;
      button.addEventListener("click", action);
      return button;
    };
    actions.append(
      makeButton(profile.id === activeChildId ? "Selected" : "Switch", () => {
        activeChildId = profile.id;
        localStorage.setItem(ACTIVE_KEY, activeChildId);
        loadHome();
      }),
      makeButton("Edit", () => { profileReturnScreen = "parentScreen"; openProfileForm(profile); }),
      makeButton("Delete", () => {
        if (!confirm("Delete " + profile.name + "'s profile?")) return;
        profiles = profiles.filter(item => item.id !== profile.id);
        if (activeChildId === profile.id) activeChildId = profiles.length ? profiles[0].id : null;
        saveProfiles();
        if (activeChildId) localStorage.setItem(ACTIVE_KEY, activeChildId);
        else localStorage.removeItem(ACTIVE_KEY);
        if (profiles.length) {
          renderProfileList();
          loadHome();
        } else {
          openProfileForm();
        }
      }, "delete-button")
    );
    row.append(details, actions);
    list.appendChild(row);
  });
}

function openParentScreen() {
  const child = getActiveChild();
  if (!child) return;
  $("parentPlan").value = String(child.plan);
  $("parentTheme").value = child.theme || "lavender";
  renderProfileList();
  showScreen("parentScreen");
}

function saveParentSettings() {
  const child = getActiveChild();
  if (!child) return;
  child.plan = $("parentPlan").value;
  child.theme = $("parentTheme").value;
  saveProfiles();
  loadHome();
  showMessage("Settings saved!");
}

function startApp() {
  loadStoredProfiles();
  $("childBirthday").addEventListener("change", updateAgeFromBirthday);
  $("profileForm").addEventListener("submit", createOrUpdateProfile);
  document.querySelectorAll("[data-activity]").forEach(button => {
    button.addEventListener("click", () => openActivity(button.dataset.activity));
  });
  $("switchChildBtn").addEventListener("click", openParentScreen);
  $("parentBtn").addEventListener("click", openParentScreen);
  $("backToHomeBtn").addEventListener("click", loadHome);
  $("parentBackBtn").addEventListener("click", openParentScreen);
  $("listenBtn").addEventListener("click", speakCurrentItem);
  $("previousBtn").addEventListener("click", previousItem);
  $("nextBtn").addEventListener("click", nextItem);
  $("addChildBtn").addEventListener("click", () => openProfileForm());
  $("saveSettingsBtn").addEventListener("click", saveParentSettings);

  $("app").hidden = false;
  $("loadingScreen").hidden = true;
  if (profiles.length && getActiveChild()) loadHome();
  else openProfileForm();
}



const PLAN_DETAILS = {
 "1": {name:"Tiny Explorer", features:["ABC first letters", "Numbers 1–5", "Colours and simple discovery"], modules:["alphabet","numbers","art"]},
 "2": {name:"Little Learner", features:["Everything in Tiny Explorer", "Animal discovery", "Rhymes and listening"], modules:["alphabet","numbers","art","animals","rhymes"]},
 "3": {name:"Smart Explorer", features:["Everything in Little Learner", "Early addition and subtraction", "Short stories"], modules:["alphabet","numbers","art","animals","rhymes","maths","stories"]},
 "4": {name:"Super Learner", features:["Everything in Smart Explorer", "Interactive finding games", "Creative activities"], modules:["alphabet","numbers","art","animals","rhymes","maths","stories","games"]},
 "5": {name:"Complete Learning", features:["All eight learning modules", "ABC, numbers and early maths", "Rhymes, stories, games, art and animals"], modules:["alphabet","numbers","art","animals","rhymes","maths","stories","games"]}
};
const THEME_DETAILS = {lavender:["Lavender Dream","#9a82df","#f1ecff"],blue:["Sky Blue","#63a9e8","#e8f4ff"],pink:["Pink Dream","#e88db9","#ffecf4"],yellow:["Sunny Yellow","#e4b83f","#fff5d9"],green:["Nature Green","#70b77a","#eaf6e9"]};
let moduleCountdown = null;
let profileReturnScreen = "homeScreen";
function showPlanFeatures(value, targetId) {
 const data=PLAN_DETAILS[String(value)]||PLAN_DETAILS["1"], el=$(targetId); if(!el)return;
 el.innerHTML=`<strong>${data.name}</strong><ul>${data.features.map(x=>`<li>${x}</li>`).join("")}</ul>`;
}
function showThemePreview(value,targetId) {
 const data=THEME_DETAILS[value]||THEME_DETAILS.lavender,el=$(targetId);if(!el)return;
 el.innerHTML=`<span class="theme-preview-dot" style="background:${data[1]}"></span><span>${data[0]} preview</span>`;
 el.style.background=data[2];el.style.borderColor=data[1];
}
function applyTheme(theme) {
 const key=THEME_DETAILS[theme]?theme:"lavender";
 document.body.classList.remove("theme-lavender","theme-blue","theme-pink","theme-yellow","theme-green");
 document.body.classList.add("theme-"+key);
 const palettes={
  lavender:{primary:"#9a82df",dark:"#6249a8"},
  blue:{primary:"#63a9e8",dark:"#286da8"},
  pink:{primary:"#e88db9",dark:"#ad4f7d"},
  yellow:{primary:"#e4b83f",dark:"#947016"},
  green:{primary:"#70b77a",dark:"#397447"}
 };
 document.documentElement.style.setProperty("--primary",palettes[key].primary);
 document.documentElement.style.setProperty("--primary-dark",palettes[key].dark);
}
function updateActivityAvailability(){
 const child=getActiveChild();if(!child)return;const allowed=PLAN_DETAILS[String(child.plan)||"1"].modules;
 document.querySelectorAll("[data-activity]").forEach(btn=>{
  const key=btn.dataset.activity,desc=btn.querySelector(".activity-description");
  btn.classList.toggle("locked-activity",!allowed.includes(key));btn.setAttribute("aria-disabled",String(!allowed.includes(key)));
  if(desc){if(!desc.dataset.original)desc.dataset.original=desc.textContent.trim();desc.textContent=allowed.includes(key)?desc.dataset.original:"🔒 Included in a higher plan";}
 });
}
function openActivity(name){
 const child=getActiveChild();if(!child||!activities[name])return;
 if(!PLAN_DETAILS[String(child.plan)||"1"].modules.includes(name)){showMessage("This module is included in a higher learning plan. A parent can change the plan in Parent Settings.");return;}
 currentActivity=name;currentItemIndex=0;$ ("activityHeading").textContent=activities[name].title;$("listenBtn").textContent=name==="rhymes"?"🎵 Play rhyme":name==="stories"?"📖 Read story aloud":"🔊 Listen";showScreen("activityScreen");displayActivityItem();say(name==="rhymes"?"Welcome to Rhyme Time. Let's say the rhyme together!":name==="stories"?"Welcome to Story Garden. Let's enjoy a story!":`Welcome to ${activities[name].title}. Let's learn together!`);
}
function displayActivityItem(){
 const a=activities[currentActivity];if(!a)return;const item=a.items[currentItemIndex];
 $("learningEmoji").textContent=item[0];$("learningTitle").textContent=item[1];$("learningDescription").textContent=item[2];
 let progress=$("activityProgress");if(!progress){progress=document.createElement("p");progress.id="activityProgress";progress.className="activity-progress";$("learningTitle").after(progress);}
 progress.textContent=`${currentActivity==="rhymes"?"Rhyme":currentActivity==="stories"?"Story":"Activity"} ${currentItemIndex+1} of ${a.items.length}`;
 const child=getActiveChild();$("starCounter").textContent="⭐ "+(child?.stars||0);
 $("previousBtn").disabled=currentItemIndex===0;
 $("nextBtn").textContent=currentItemIndex===a.items.length-1?"Finish module ✓":"Next →";
 if("speechSynthesis" in window) speechSynthesis.cancel();
}
function say(message){
 if(!("speechSynthesis" in window))return;
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.lang="en-IN";u.rate=.88;u.pitch=1.08;u.volume=1;
 const voices=speechSynthesis.getVoices();const v=voices.find(x=>/en-IN/i.test(x.lang))||voices.find(x=>/^en/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u);
}
function nextItem(){
 const a=activities[currentActivity];if(!a)return;
 if(currentItemIndex===a.items.length-1){finishModule();return;}
 currentItemIndex++;const child=getActiveChild();if(child){child.stars=(child.stars||0)+1;saveProfiles();}displayActivityItem();
}
function finishModule(){
 if(moduleCountdown!==null)return;
 const overlay=$("completionOverlay"),app=$("app"),title=activities[currentActivity].title;
 $("completionMessage").textContent=`Parents: ${title} has ended. This learning module is complete.`;
 let seconds=5;$("completionCountdown").textContent=seconds;$("countdownBar").style.width="100%";
 overlay.hidden=false;app.inert=true;document.body.classList.add("completion-active");
 say(`Attention parents. The ${title} module has ended. This learning module is now complete.`);
 moduleCountdown=setInterval(()=>{seconds--;$("completionCountdown").textContent=seconds;$("countdownBar").style.width=(seconds*20)+"%";
  if(seconds<=0){clearInterval(moduleCountdown);moduleCountdown=null;if("speechSynthesis" in window)speechSynthesis.cancel();overlay.hidden=true;app.inert=false;document.body.classList.remove("completion-active");currentActivity="";loadHome();}
 },1000);
}
function startApp(){
 loadStoredProfiles();
 $("childBirthday").addEventListener("change",updateAgeFromBirthday);
 $("profileForm").addEventListener("submit",createOrUpdateProfile);
 $("learningPlan").addEventListener("change",()=>showPlanFeatures($("learningPlan").value,"planFeatures"));
 $("childTheme").addEventListener("change",()=>{showThemePreview($("childTheme").value,"themePreview");applyTheme($("childTheme").value);});
 $("parentPlan").addEventListener("change",()=>showPlanFeatures($("parentPlan").value,"parentPlanFeatures"));
 $("parentTheme").addEventListener("change",()=>{showThemePreview($("parentTheme").value,"parentThemePreview");applyTheme($("parentTheme").value);});
 document.querySelectorAll("[data-activity]").forEach(btn=>btn.addEventListener("click",()=>openActivity(btn.dataset.activity)));
 $("switchChildBtn").addEventListener("click",requestParentAccess);$("parentBtn").addEventListener("click",requestParentAccess);
 $("backToHomeBtn").addEventListener("click",()=>{if("speechSynthesis" in window)speechSynthesis.cancel();loadHome();});$("parentBackBtn").addEventListener("click",()=>{loadHome();});
 $("listenBtn").addEventListener("click",speakCurrentItem);$("previousBtn").addEventListener("click",previousItem);$("nextBtn").addEventListener("click",nextItem);
 $("addChildBtn").addEventListener("click",()=>{profileReturnScreen="parentScreen";openProfileForm();});$("profileBackBtn").addEventListener("click",()=>{profileReturnScreen="homeScreen";originalOpenParentScreen();});$("saveSettingsBtn").addEventListener("click",saveParentSettings);$("changePatternBtn").addEventListener("click",()=>beginPatternSetup(true));
 $("app").hidden=false;$("loadingScreen").hidden=true;
 if(profiles.length&&getActiveChild())loadHome();else openProfileForm();
}
// Refresh the selected child's badges and plan locks whenever home is shown.
const originalLoadHome=loadHome;
loadHome=function(){originalLoadHome();const child=getActiveChild();if(child){updateActivityAvailability();$("childPlanBadge").textContent=PLAN_DETAILS[String(child.plan)||"1"].name;}};
const originalOpenProfileForm=openProfileForm;
openProfileForm=function(profile=null){originalOpenProfileForm(profile);$("learningPlan").value=String(profile?.plan||"1");showPlanFeatures($("learningPlan").value,"planFeatures");showThemePreview($("childTheme").value,"themePreview");const back=$("profileBackBtn");if(back)back.hidden=profileReturnScreen!=="parentScreen";};
const originalOpenParentScreen=openParentScreen;
openParentScreen=function(){originalOpenParentScreen();const child=getActiveChild();if(child){showPlanFeatures($("parentPlan").value,"parentPlanFeatures");showThemePreview($("parentTheme").value,"parentThemePreview");}};

const PARENT_PATTERN_KEY = "littleStarsParentPatternV1";
let patternMode = "unlock";
let patternFirst = "";
let patternCurrent = [];
let patternPointerDown = false;
let patternReturnToDashboard = false;

function ensurePatternLockUI() {
  if ($("patternLockOverlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "patternLockOverlay";
  overlay.className = "pattern-lock-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <section class="pattern-lock-card" role="dialog" aria-modal="true" aria-labelledby="patternLockTitle">
      <div style="font-size:38px">🔐</div>
      <h2 id="patternLockTitle">Parent Dashboard</h2>
      <p id="patternLockInstruction">Draw your parent pattern.</p>
      <div id="patternLockGrid" class="pattern-lock-grid" aria-label="3 by 3 pattern grid">
        <svg viewBox="0 0 300 300" aria-hidden="true"><polyline id="patternLockLine" points="" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/></svg>
        ${Array.from({length:9},(_,i)=>`<button type="button" class="pattern-lock-dot" data-dot="${i}" aria-label="Pattern dot ${i+1}"></button>`).join("")}
      </div>
      <p id="patternLockStatus" class="pattern-lock-status" aria-live="polite">Connect at least 4 dots.</p>
      <div class="pattern-lock-actions">
        <button type="button" class="secondary-button" id="patternClearBtn">Clear</button>
        <button type="button" class="primary-button" id="patternConfirmBtn">Continue</button>
        <button type="button" class="secondary-button" id="patternCancelBtn">Cancel</button>
      </div>
    </section>`;
  document.body.appendChild(overlay);
  const grid = $("patternLockGrid");
  const addDot = element => {
    const index = Number(element?.dataset?.dot);
    if (!Number.isInteger(index) || patternCurrent.includes(index)) return;
    patternCurrent.push(index);
    element.classList.add("selected");
    const centers = patternCurrent.map(n => {
      const col=n%3,row=Math.floor(n/3);
      return `${50+col*100},${50+row*100}`;
    }).join(" ");
    $("patternLockLine").setAttribute("points", centers);
  };
  grid.addEventListener("pointerdown", event => {
    const dot=event.target.closest("[data-dot]");
    if (!dot) return;
    event.preventDefault(); patternPointerDown=true; patternCurrent=[]; resetPatternDrawing(); addDot(dot);
  });
  grid.addEventListener("pointermove", event => {
    if (!patternPointerDown) return;
    const element=document.elementFromPoint(event.clientX,event.clientY)?.closest?.("[data-dot]");
    if (element && grid.contains(element)) addDot(element);
  });
  const endDrawing = () => { patternPointerDown=false; };
  grid.addEventListener("pointerup", endDrawing);
  grid.addEventListener("pointercancel", endDrawing);
  $("patternClearBtn").addEventListener("click", resetPatternDrawing);
  $("patternConfirmBtn").addEventListener("click", submitPatternDrawing);
  $("patternCancelBtn").addEventListener("click", closePatternLock);
}
function resetPatternDrawing(){
  patternCurrent=[];
  document.querySelectorAll(".pattern-lock-dot").forEach(dot=>dot.classList.remove("selected"));
  const line=$("patternLockLine");if(line)line.setAttribute("points","");
}
function showPatternLock(mode, returning=false){
  ensurePatternLockUI(); patternMode=mode;patternReturnToDashboard=returning;patternFirst="";resetPatternDrawing();
  const titles={setup:"Create Parent Pattern",confirm:"Confirm Your Pattern",unlock:"Parent Dashboard",change:"Change Parent Pattern"};
  const instructions={setup:"Draw a pattern by connecting at least 4 dots.",confirm:"Draw the same pattern again to confirm.",unlock:"Draw your saved pattern to continue.",change:"Draw a new pattern using at least 4 dots."};
  $("patternLockTitle").textContent=titles[mode]||titles.unlock;
  $("patternLockInstruction").textContent=instructions[mode]||instructions.unlock;
  $("patternLockStatus").textContent="Connect at least 4 dots.";
  $("patternConfirmBtn").textContent=mode==="unlock"?"Unlock":"Continue";
  $("patternLockOverlay").hidden=false;
}
function closePatternLock(){if($("patternLockOverlay"))$("patternLockOverlay").hidden=true;resetPatternDrawing();}
function beginPatternSetup(change=false){showPatternLock(change?"change":"setup",true);}
function requestParentAccess(){
  const saved=localStorage.getItem(PARENT_PATTERN_KEY);
  showPatternLock(saved?"unlock":"setup",!saved);
}
function submitPatternDrawing(){
  const sequence=patternCurrent.join("-");
  if(patternCurrent.length<4){$("patternLockStatus").textContent="Please connect at least 4 different dots.";return;}
  if(patternMode==="setup"||patternMode==="change"){
    patternFirst=sequence;patternMode="confirm";resetPatternDrawing();
    $("patternLockTitle").textContent="Confirm Your Pattern";
    $("patternLockInstruction").textContent="Draw the same pattern one more time.";
    $("patternLockStatus").textContent="Draw your pattern again to save it.";
    $("patternConfirmBtn").textContent="Save Pattern";return;
  }
  if(patternMode==="confirm"){
    if(sequence!==patternFirst){patternFirst="";patternMode="setup";resetPatternDrawing();$("patternLockTitle").textContent="Create Parent Pattern";$("patternLockInstruction").textContent="The patterns did not match. Draw a new pattern.";$("patternLockStatus").textContent="Try again. Connect at least 4 dots.";$("patternConfirmBtn").textContent="Continue";return;}
    localStorage.setItem(PARENT_PATTERN_KEY,sequence);closePatternLock();showMessage("Parent pattern saved on this browser.");
    if(patternReturnToDashboard)openParentScreen();return;
  }
  if(sequence!==localStorage.getItem(PARENT_PATTERN_KEY)){
    resetPatternDrawing();$("patternLockStatus").textContent="That pattern does not match. Please try again.";return;
  }
  closePatternLock();openParentScreen();
}

document.addEventListener("DOMContentLoaded", startApp);

/* =========================================================
   FULL MODULE INTERACTIVITY UPGRADE
   Each module now includes a real tap-to-answer activity.
========================================================= */
const moduleChallenges = {
  alphabet: [
    {q:"Which word begins with A?", options:["Apple 🍎","Ball ⚽","Cat 🐱"], answer:0, tip:"A is for Apple!"},
    {q:"Which word begins with B?", options:["Dog 🐶","Ball ⚽","Fish 🐟"], answer:1, tip:"B is for Ball!"},
    {q:"Which word begins with C?", options:["Cat 🐱","Apple 🍎","Elephant 🐘"], answer:0, tip:"C is for Cat!"},
    {q:"Which word begins with D?", options:["Fish 🐟","Dog 🐶","Ball ⚽"], answer:1, tip:"D is for Dog!"},
    {q:"Which word begins with E?", options:["Apple 🍎","Cat 🐱","Elephant 🐘"], answer:2, tip:"E is for Elephant!"},
    {q:"Which word begins with F?", options:["Fish 🐟","Dog 🐶","Ball ⚽"], answer:0, tip:"F is for Fish!"}
  ],
  numbers: [
    {q:"How many suns do you see?", options:["1 ☀️","2 ☀️☀️","3 ☀️☀️☀️"], answer:0, tip:"One sun in the sky!"},
    {q:"How many eyes do we have?", options:["1 👁️","2 👀","3 👀"], answer:1, tip:"We have two eyes!"},
    {q:"How many sides has a triangle?", options:["2","3","4"], answer:1, tip:"A triangle has three sides!"},
    {q:"How many legs does a usual chair have?", options:["2","3","4"], answer:2, tip:"Many chairs have four legs!"},
    {q:"How many fingers are on one hand?", options:["3","5","8"], answer:1, tip:"Five fingers on one hand!"},
    {q:"What comes after five?", options:["4","6","8"], answer:1, tip:"Five, then six!"}
  ],
  maths: [
    {q:"1 apple + 1 apple = ?", options:["1 🍎","2 🍎🍎","3 🍎🍎🍎"], answer:1, tip:"One plus one makes two!"},
    {q:"2 balloons + 1 balloon = ?", options:["2 🎈🎈","3 🎈🎈🎈","4 🎈🎈🎈🎈"], answer:1, tip:"Two plus one makes three!"},
    {q:"3 stars − 1 star = ?", options:["1 ⭐","2 ⭐⭐","3 ⭐⭐⭐"], answer:1, tip:"Three take away one leaves two!"},
    {q:"4 toys − 2 toys = ?", options:["1","2","4"], answer:1, tip:"Four take away two leaves two!"}
  ],
  games: [
    {q:"Tap the dog!", options:["🐱 Cat","🐶 Dog","🐰 Rabbit"], answer:1, tip:"Woof woof! You found the dog!"},
    {q:"Tap the apple!", options:["🍌 Banana","🍇 Grapes","🍎 Apple"], answer:2, tip:"Crunchy apple! Great finding!"},
    {q:"Tap the star!", options:["🌙 Moon","⭐ Star","☁️ Cloud"], answer:1, tip:"Twinkle, twinkle! You found the star!"}
  ],
  art: [
    {q:"Which one is RED?", options:["🍓 Strawberry","🍃 Leaf","🌊 Water"], answer:0, tip:"A strawberry is red!"},
    {q:"Which one is BLUE?", options:["🍋 Lemon","🌊 Water","🍊 Orange"], answer:1, tip:"Water can look blue!"},
    {q:"Which one is YELLOW?", options:["🍇 Grapes","🍃 Leaf","☀️ Sun"], answer:2, tip:"The sun looks bright and yellow!"},
    {q:"Which one is GREEN?", options:["🍃 Leaf","🍓 Strawberry","🍇 Grapes"], answer:0, tip:"Leaves are often green!"},
    {q:"Which one can be PURPLE?", options:["🍇 Grapes","🍋 Lemon","🥕 Carrot"], answer:0, tip:"Some grapes are purple!"}
  ],
  animals: [
    {q:"Which animal can ROAR?", options:["🦁 Lion","🐰 Rabbit","🐟 Fish"], answer:0, tip:"A lion can roar!"},
    {q:"Which animal has a long TRUNK?", options:["🐧 Penguin","🐘 Elephant","🐱 Cat"], answer:1, tip:"An elephant has a trunk!"},
    {q:"Which bird cannot fly?", options:["🦅 Eagle","🐦 Sparrow","🐧 Penguin"], answer:2, tip:"Penguins are birds that cannot fly!"},
    {q:"Which animal lives in the sea?", options:["🐬 Dolphin","🐪 Camel","🐔 Hen"], answer:0, tip:"Dolphins live in water!"},
    {q:"Which animal has a very long neck?", options:["🐢 Turtle","🦒 Giraffe","🐻 Bear"], answer:1, tip:"A giraffe has a very long neck!"}
  ],
  rhymes: [
    {q:"What twinkles in the night rhyme?", options:["🌟 Star","🚗 Car","🍎 Apple"], answer:0, tip:"The little star twinkles at night!"},
    {q:"Where did the bouncy frog sit?", options:["On a log","In a shoe","On a cloud"], answer:0, tip:"The frog sat on a log!"},
    {q:"Who do we say good morning to?", options:["The sun","A snowman","A pillow"], answer:0, tip:"Good morning, sun!"},
    {q:"What sound does the busy bee make?", options:["Moo moo","Buzz buzz","Quack quack"], answer:1, tip:"A bee goes buzz buzz!"},
    {q:"What does the little train say?", options:["Chugga-chugga","Splash splash","Meow meow"], answer:0, tip:"The train goes chugga-chugga!"},
    {q:"What can appear after the rain?", options:["A rainbow","A snow cake","A kite indoors"], answer:0, tip:"A rainbow can appear after rain!"},
    {q:"Who takes her time?", options:["Tilly the turtle","A racing car","A rocket"], answer:0, tip:"Tilly the turtle takes her time!"},
    {q:"What floats up high?", options:["A balloon","A stone","A chair"], answer:0, tip:"A balloon can float up high!"}
  ],
  stories: [
    {q:"Who did Milo help?", options:["A little chick","A little fish","A little bear"], answer:0, tip:"Milo helped a little chick find its family!"},
    {q:"What did Tara plant?", options:["A tiny seed","A toy car","A big rock"], answer:0, tip:"Tara planted a tiny seed and cared for it!"},
    {q:"What did Finn share?", options:["Berries","Shoes","Books"], answer:0, tip:"Finn shared his berries with his friends!"},
    {q:"What did Ellie want to make?", options:["A big splash","A tall tower","A paper boat"], answer:0, tip:"Ellie practised and made a big splash!"},
    {q:"Who cared for the garden?", options:["A kind child","A robot","A pirate"], answer:0, tip:"A kind child watered the flowers!"},
    {q:"What did Benny do before bed?", options:["Brushed his teeth","Went swimming","Built a treehouse"], answer:0, tip:"Benny put away toys, brushed his teeth and chose a book!"}
  ]
};

let answeredChallenges = new Set();
function ensureChallengePanel(){
  let panel=$("challengePanel");
  if(!panel){
    panel=document.createElement("section");panel.id="challengePanel";panel.className="challenge-panel";
    const card=$("learningDescription").closest(".learning-card");
    card.appendChild(panel);
  }
  return panel;
}
function renderChallenge(){
  const panel=ensureChallengePanel();
  const challenge=(moduleChallenges[currentActivity]||[])[currentItemIndex];
  if(!challenge){panel.hidden=true;panel.replaceChildren();return;}
  panel.hidden=false;
  panel.replaceChildren();
  const heading=document.createElement("h3");heading.textContent=challenge.q;
  const choices=document.createElement("div");choices.className="challenge-options";
  const feedback=document.createElement("p");feedback.className="challenge-feedback";feedback.setAttribute("aria-live","polite");feedback.textContent="Choose an answer!";
  challenge.options.forEach((option,index)=>{
    const button=document.createElement("button");button.type="button";button.className="challenge-option";button.textContent=option;
    button.addEventListener("click",()=>{
      if(answeredChallenges.has(`${currentActivity}-${currentItemIndex}`))return;
      if(index===challenge.answer){
        answeredChallenges.add(`${currentActivity}-${currentItemIndex}`);
        feedback.textContent="⭐ That's right! "+challenge.tip;feedback.classList.add("correct");
        choices.querySelectorAll("button").forEach(b=>b.disabled=true);
        const child=getActiveChild();if(child){child.stars=(child.stars||0)+1;stars=child.stars;saveProfiles();$("starCounter").textContent="⭐ "+stars;}
        say(challenge.tip);
      }else{feedback.textContent="Almost! Try once more. 💛";feedback.classList.remove("correct");say("Try again!");}
    });
    choices.appendChild(button);
  });
  if(answeredChallenges.has(`${currentActivity}-${currentItemIndex}`)){
    feedback.textContent="⭐ You already solved this one! "+challenge.tip;feedback.classList.add("correct");
    choices.querySelectorAll("button").forEach(b=>b.disabled=true);
  }
  panel.append(heading,choices,feedback);
}
const baseDisplayActivityItem=displayActivityItem;
displayActivityItem=function(){baseDisplayActivityItem();renderChallenge();};
const baseOpenActivity=openActivity;
openActivity=function(name){answeredChallenges=new Set();baseOpenActivity(name);};


/* =========================================================
   ABC 26 + PLAN-BASED NUMBER ADVENTURE + MICROSOFT ZIRA
========================================================= */
const completeAlphabet = [
  ["A","Apple 🍎","A is for Apple. Apple begins with the letter A."],
  ["B","Ball ⚽","B is for Ball. Ball begins with the letter B."],
  ["C","Cat 🐱","C is for Cat. Cat begins with the letter C."],
  ["D","Dog 🐶","D is for Dog. Dog begins with the letter D."],
  ["E","Elephant 🐘","E is for Elephant. Elephant begins with the letter E."],
  ["F","Fish 🐟","F is for Fish. Fish begins with the letter F."],
  ["G","Grapes 🍇","G is for Grapes. Grapes begins with the letter G."],
  ["H","House 🏠","H is for House. House begins with the letter H."],
  ["I","Ice cream 🍦","I is for Ice cream. Ice cream begins with the letter I."],
  ["J","Juice 🧃","J is for Juice. Juice begins with the letter J."],
  ["K","Kite 🪁","K is for Kite. Kite begins with the letter K."],
  ["L","Lion 🦁","L is for Lion. Lion begins with the letter L."],
  ["M","Moon 🌙","M is for Moon. Moon begins with the letter M."],
  ["N","Nest 🪺","N is for Nest. Nest begins with the letter N."],
  ["O","Orange 🍊","O is for Orange. Orange begins with the letter O."],
  ["P","Penguin 🐧","P is for Penguin. Penguin begins with the letter P."],
  ["Q","Queen 👑","Q is for Queen. Queen begins with the letter Q."],
  ["R","Rabbit 🐰","R is for Rabbit. Rabbit begins with the letter R."],
  ["S","Sun ☀️","S is for Sun. Sun begins with the letter S."],
  ["T","Turtle 🐢","T is for Turtle. Turtle begins with the letter T."],
  ["U","Umbrella ☂️","U is for Umbrella. Umbrella begins with the letter U."],
  ["V","Van 🚐","V is for Van. Van begins with the letter V."],
  ["W","Whale 🐳","W is for Whale. Whale begins with the letter W."],
  ["X","Xylophone 🎼","X is for Xylophone. Xylophone begins with the letter X."],
  ["Y","Yo-yo 🪀","Y is for Yo-yo. Yo-yo begins with the letter Y."],
  ["Z","Zebra 🦓","Z is for Zebra. Zebra begins with the letter Z."]
];
activities.alphabet.items = completeAlphabet.map(([letter,word,description]) => [letter, `${letter} is for ${word}`, description]);
moduleChallenges.alphabet = completeAlphabet.map(([letter,word]) => ({
  q: `Which letter starts ${word.replace(/\s[\p{Extended_Pictographic}].*$/u, "")}?`,
  options: [letter, String.fromCharCode(65 + ((letter.charCodeAt(0)-65+4)%26)), String.fromCharCode(65 + ((letter.charCodeAt(0)-65+9)%26))],
  answer: 0,
  tip: `${letter} is for ${word}!`
}));

const numberPlanLimits = {"1":5,"2":10,"3":20,"4":50,"5":100};
function numberWords(n){
  const ones=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
  const tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
  if(n<20)return ones[n];
  return tens[Math.floor(n/10)] + (n%10 ? "-"+ones[n%10] : "");
}
function buildNumberAdventure(plan){
  const limit=numberPlanLimits[String(plan)]||5;
  const items=[],challenges=[];
  for(let n=1;n<=limit;n++){
    const word=numberWords(n);
    const visual=n<=10 ? ("🔵 ".repeat(n)).trim() : `🔢 ${n}`;
    items.push([n<=10 ? ["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣","7️⃣","8️⃣","9️⃣","🔟"][n-1] : "🔢", `${n} — ${word[0].toUpperCase()+word.slice(1)}`, `This is number ${n}. ${word[0].toUpperCase()+word.slice(1)}. ${visual}`]);
    let opts;
    if(n===1) opts=[1,2,3];
    else if(n===limit) opts=[n-2,n-1,n];
    else opts=[n-1,n,n+1];
    const answer=n===1?0:(n===limit?2:1);
    challenges.push({q:`Find number ${n}. Which one is ${word}?`,options:opts.map(x=>String(x)),answer,tip:`Correct! This is ${n}, ${word}.`});
  }
  activities.numbers.items=items;
  moduleChallenges.numbers=challenges;
  return limit;
}
const previousOpenActivityForNumberPlan = openActivity;
openActivity = function(name){
  if(name==="numbers"){
    const child=getActiveChild();
    const limit=buildNumberAdventure(child?.plan||"1");
    const result=previousOpenActivityForNumberPlan(name);
    const heading=$("activityHeading");
    if(heading) heading.textContent=`Number Adventure • 1 to ${limit}`;
    return result;
  }
  return previousOpenActivityForNumberPlan(name);
};

// Prefer the Windows voice named Microsoft Zira when the browser exposes it.
// If it is unavailable, fall back to an installed US English voice.
say = function(message){
  if(!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(String(message));
  utterance.lang="en-US";utterance.rate=0.9;utterance.pitch=1.05;utterance.volume=1;
  const voices=window.speechSynthesis.getVoices();
  const zira=voices.find(v=>/Microsoft Zira/i.test(v.name));
  const usEnglish=voices.find(v=>/^en-US$/i.test(v.lang))||voices.find(v=>/^en-US/i.test(v.lang));
  const anyEnglish=voices.find(v=>/^en/i.test(v.lang));
  const chosen=zira||usEnglish||anyEnglish;
  if(chosen){utterance.voice=chosen;utterance.lang=chosen.lang||"en-US";}
  window.speechSynthesis.speak(utterance);
};
if("speechSynthesis" in window){
  window.speechSynthesis.onvoiceschanged=()=>{};
}

/* =========================================================
   MOVING CHARACTERS + SIMPLE SPEECH  (“A for Apple”)
   Letter and picture sit far apart.
   Picture gently glides left ↔ right.
   Works for every module.
========================================================= */

const alphabetEmojis = {
  A: "🍎", B: "⚽", C: "🐱", D: "🐶", E: "🐘", F: "🐟",
  G: "🍇", H: "🏠", I: "🍦", J: "🧃", K: "🪁", L: "🦁",
  M: "🌙", N: "🪺", O: "🍊", P: "🐧", Q: "👑", R: "🐰",
  S: "☀️", T: "🐢", U: "☂️", V: "🚐", W: "🐳", X: "🎼",
  Y: "🪀", Z: "🦓"
};

function cleanWord(text) {
  return String(text || "")
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ensureCharacterStage() {
  let stage = $("characterStage");
  if (stage) return stage;
  stage = document.createElement("div");
  stage.id = "characterStage";
  stage.className = "character-stage";
  stage.innerHTML =
    '<span class="big-letter" id="stageLetter" aria-hidden="true"></span>' +
    '<span class="moving-character" id="stageCharacter" aria-hidden="true"></span>';
  const emojiEl = $("learningEmoji");
  if (emojiEl && emojiEl.parentNode) {
    emojiEl.parentNode.insertBefore(stage, emojiEl);
  }
  return stage;
}

function showMovingCharacter(emoji, letter) {
  const stage = ensureCharacterStage();
  const card = $("learningDescription") && $("learningDescription").closest(".learning-card");
  if (card) card.classList.add("has-character-stage");

  const charEl = $("stageCharacter");
  const letterEl = $("stageLetter");
  if (!charEl) return;

  // restart left-right glide
  charEl.style.animation = "none";
  void charEl.offsetWidth;
  charEl.textContent = emoji || "🌟";
  charEl.style.animation = "";

  if (letter) {
    stage.classList.remove("no-letter");
    if (letterEl) {
      letterEl.textContent = letter;
      letterEl.style.display = "block";
    }
  } else {
    stage.classList.add("no-letter");
    if (letterEl) letterEl.style.display = "none";
  }
  stage.hidden = false;
}

function hideMovingCharacter() {
  const stage = $("characterStage");
  if (stage) stage.hidden = true;
  const card = $("learningDescription") && $("learningDescription").closest(".learning-card");
  if (card) card.classList.remove("has-character-stage");
}

const prevDisplayForCharacters = displayActivityItem;
displayActivityItem = function () {
  prevDisplayForCharacters();

  const activity = activities[currentActivity];
  if (!activity) return;
  const item = activity.items[currentItemIndex];
  if (!item) return;

  if (currentActivity === "alphabet") {
    const letter = item[0];
    showMovingCharacter(alphabetEmojis[letter] || "🌟", letter);
  } else {
    showMovingCharacter(item[0] || "🌟", null);
  }
};

speakCurrentItem = function () {
  if (!("speechSynthesis" in window)) {
    showMessage("Speech is not supported in this browser.");
    return;
  }
  const activity = activities[currentActivity];
  if (!activity) return;
  const item = activity.items[currentItemIndex];
  if (!item) return;

  window.speechSynthesis.cancel();

  let textToSay;
  if (currentActivity === "alphabet") {
    const letter = item[0];
    const wordPart = cleanWord(item[1].replace(/^.\s+is\s+for\s+/i, ""));
    textToSay = letter + " for " + wordPart;   // “A for Apple”
  } else if (currentActivity === "numbers") {
    textToSay = cleanWord(item[1].split("—")[1] || item[1]);
  } else if (currentActivity === "animals" || currentActivity === "art") {
    textToSay = cleanWord(item[1]);
  } else if (currentActivity === "maths") {
    textToSay = cleanWord(item[1]) + ". " + item[2];
  } else if (currentActivity === "games") {
    textToSay = cleanWord(item[1]) + ". " + item[2];
  } else {
    textToSay = cleanWord(item[1]) + ". " + item[2];
  }

  const utterance = new SpeechSynthesisUtterance(textToSay);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  utterance.pitch = 1.08;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const zira = voices.find(v => /Microsoft Zira/i.test(v.name));
  const usEnglish = voices.find(v => /^en-US$/i.test(v.lang)) ||
                    voices.find(v => /^en-US/i.test(v.lang));
  const anyEnglish = voices.find(v => /^en/i.test(v.lang));
  const chosen = zira || usEnglish || anyEnglish;
  if (chosen) {
    utterance.voice = chosen;
    utterance.lang = chosen.lang || "en-US";
  }
  window.speechSynthesis.speak(utterance);
};

const prevDisplayForAutoSpeak = displayActivityItem;
displayActivityItem = function () {
  prevDisplayForAutoSpeak();
  if (currentActivity === "alphabet" || currentActivity === "numbers") {
    clearTimeout(window._autoSpeakTimer);
    window._autoSpeakTimer = setTimeout(function () {
      if (!window.speechSynthesis.speaking) {
        speakCurrentItem();
      }
    }, 600);
  }
};