let array = [];
const container = document.getElementById("array-container");
let DEFAULT_SPEED = 600;
function updateSpeed() {
  const slider = document.getElementById("speedSlider");
  DEFAULT_SPEED = 1600 - parseInt(slider.value);
}
//  دالة لتبديل الاقسام بين بعضها
function handleOperationChange() {
  let selectedAlgo = document.getElementById("algoSelect").value;
  let sortingSection = document.getElementById("sortingSection");
  let searchingSection = document.getElementById("searchingSection");

  container.innerHTML = "";
  array = [];

  if (selectedAlgo === "linear_search") {
    sortingSection.classList.add("hidden");
    searchingSection.classList.remove("hidden");
  } else {
    searchingSection.classList.add("hidden");
    sortingSection.classList.remove("hidden");
    generateNewArray();
  }
}

//  دالة رسم وعرض البطاقات
async function renderArrayWithAnimation() {
  container.innerHTML = "";

  for (let i = 0; i < array.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card-wrapper");
    card.id = `card-${i}`;
    card.innerText = array[i];

    container.appendChild(card);
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
}

// توليد مصفوفة عشوائية تلقائية (خاصة بالفرز)
async function generateNewArray() {
  array = [];
  for (let i = 0; i < 8; i++) {
    array.push(Math.floor(Math.random() * 89) + 10);
  }
  await renderArrayWithAnimation();
}

// حقن مصفوفة الفرز
async function loadCustomArray() {
  const inputField = document.getElementById("customInput");
  const inputVal = inputField.value;
  if (!inputVal) return alert(" يرجى إدخال البيانات أولاً!");

  array = inputVal
    .split(",")
    .map((num) => parseInt(num.trim()))
    .filter((num) => !isNaN(num));
  if (array.length > 12) array = array.slice(0, 12);

  inputField.value = "";
  await renderArrayWithAnimation();
}

// حقن مصفوفة البحث الخطي
async function loadArrayForSearch() {
  const inputField = document.getElementById("arrayInputForSearch");
  const inputVal = inputField.value;
  if (!inputVal) return alert("🚨 يرجى إدخال أرقام مصفوفة البحث أولاً!");

  array = inputVal
    .split(",")
    .map((num) => parseInt(num.trim()))
    .filter((num) => !isNaN(num));
  if (array.length > 12) array = array.slice(0, 12);

  inputField.value = "";
  await renderArrayWithAnimation();
}

function sleep() {
  return new Promise((resolve) => setTimeout(resolve, DEFAULT_SPEED));
}

// بدء الفرز من جديد
async function startSorting() {
  let cards = document.getElementsByClassName("card-wrapper");
  if (cards.length === 0) return;

  for (let card of cards) {
    card.style.animation = "none";
    card.className = "card-wrapper";
  }

  await selectionSort(cards);
}

// البحث الخطي
async function startLinearSearch() {
  let cards = document.getElementsByClassName("card-wrapper");
  let targetField = document.getElementById("targetInput");
  let targetValue = parseInt(targetField.value);

  if (cards.length === 0) {
    alert(" يرجى حقن مصفوفة البحث أولاً لتظهر العناصر!");
    return;
  }
  if (isNaN(targetValue)) {
    alert("🚨 يرجى إدخال الرقم المراد البحث عنه في الحقل الصغير!");
    return;
  }

  for (let card of cards) {
    card.style.animation = "none";
    card.className = "card-wrapper";
  }

  let itemFound = false;

  for (let i = 0; i < array.length; i++) {
    cards[i].className = "card-wrapper searching-now";
    await sleep();

    if (array[i] === targetValue) {
      cards[i].className = "card-wrapper secured";
      itemFound = true;
      break;
    } else {
      cards[i].className = "card-wrapper scanning";
      await sleep();
    }
  }

  if (!itemFound) {
    alert(`❌ العنصر (${targetValue}) غير موجود في هذه المصفوفة.`);
  }
}

//  خوارزمية الفرز بالاختيار
async function selectionSort(cards) {
  let n = array.length;
  for (let i = 0; i < n; i++) {
    let min_idx = i;
    cards[i].className = "card-wrapper scanning";
    for (let j = i + 1; j < n; j++) {
      cards[j].style.borderColor = "#fff";
      await sleep();
      if (array[j] < array[min_idx]) {
        if (min_idx !== i) cards[min_idx].className = "card-wrapper";
        min_idx = j;
        cards[min_idx].className = "card-wrapper scanning";
      } else {
        cards[j].style.borderColor = "var(--cyber-green)";
      }
    }
    if (min_idx !== i) {
      let temp = array[i];
      array[i] = array[min_idx];
      array[min_idx] = temp;
      let valI = cards[i].innerText;
      cards[i].innerText = cards[min_idx].innerText;
      cards[min_idx].innerText = valI;

      cards[i].className = "card-wrapper shuffling";
      cards[min_idx].className = "card-wrapper shuffling";
      await sleep();
    }
    cards[i].className = "card-wrapper secured";
    if (min_idx !== i) cards[min_idx].className = "card-wrapper";
    await sleep();
  }
}

// الإقلاع التلقائي للفرز عند تحميل الصفحة
window.onload = function () {
  generateNewArray();
};
