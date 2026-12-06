function createHearts() {
  const container = document.getElementById('floatingHearts');
  const icons = ['♥', '♡', '✿', '✨', '🌸', '🩷'];
  setInterval(() => {
    const el = document.createElement('span');
    el.className = 'heart-particle';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 14 + 12) + 'px';
    el.style.animationDuration = (Math.random() * 6 + 6) + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), 12000);
  }, 850);
}
createHearts();

const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const entryForm = document.getElementById('entryForm');
const entryCode = document.getElementById('entryCode');
const entryError = document.getElementById('entryError');

musicToggle.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
    } catch (error) {
      musicToggle.textContent = 'Tap to play background music ♫';
    }
  } else {
    backgroundMusic.pause();
  }
});

backgroundMusic.addEventListener('play', () => {
  musicToggle.textContent = 'Pause background music ♫';
  musicToggle.setAttribute('aria-pressed', 'true');
});

backgroundMusic.addEventListener('pause', () => {
  musicToggle.textContent = 'Play background music ♫';
  musicToggle.setAttribute('aria-pressed', 'false');
});

backgroundMusic.addEventListener('error', () => {
  musicToggle.textContent = 'Music unavailable';
  musicToggle.disabled = true;
});

entryForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (entryCode.value !== '7826') {
    entryError.textContent = 'That code is not quite right. Please try again ♥';
    entryCode.value = '';
    entryCode.focus();
    return;
  }

  entryError.textContent = '';
  document.getElementById('entryGate').hidden = true;
  document.getElementById('pageContent').hidden = false;

  backgroundMusic.play().catch(() => {
    musicToggle.textContent = 'Tap to play background music ♫';
  });
});

let selectedActivity = 'Night walk at the night market';
const homeTicketActivity = document.getElementById('homeTicketActivity');
const homeTicketDate = document.getElementById('homeTicketDate');
const homeTicketTime = document.getElementById('homeTicketTime');

document.querySelectorAll('.choice-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedActivity = card.dataset.value;
    homeTicketActivity.textContent = selectedActivity;
  });
});

const arena = document.getElementById('arena');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const teaseText = document.getElementById('teaseText');

const teaseLines = [
  'Oops! Too slow, darling 😄',
  'Are you sure? Ice cream is waiting! 🍦',
  'The No button is getting shy...',
  'Look how big Yes is getting! ♥',
  'Almost gone... just click Yes! 😂',
  'Error 404: "No" not found! 💕'
];

let noDodges = 0;
let noScale = 1;
let yesScale = 1;

function evadeNoButton() {
  noDodges++;
  noScale = Math.max(0.22, noScale - 0.11);
  yesScale = Math.min(2.15, yesScale + 0.15);

  const arenaRect = arena.getBoundingClientRect();
  const btnWidth = noBtn.offsetWidth * noScale;
  const btnHeight = noBtn.offsetHeight * noScale;

  const maxX = Math.max(10, arenaRect.width - btnWidth - 16);
  const maxY = Math.max(10, arenaRect.height - btnHeight - 16);

  const randX = Math.floor(Math.random() * maxX) + 8;
  const randY = Math.floor(Math.random() * maxY) + 8;

  noBtn.style.right = 'auto';
  noBtn.style.left = randX + 'px';
  noBtn.style.top = randY + 'px';
  noBtn.style.transform = `scale(${noScale})`;

  yesBtn.style.transform = `scale(${yesScale})`;
  teaseText.textContent = teaseLines[Math.min(noDodges - 1, teaseLines.length - 1)];
}

noBtn.addEventListener('mouseenter', evadeNoButton);
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  evadeNoButton();
});
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  evadeNoButton();
}, { passive: false });

const stepAsk = document.getElementById('stepAsk');
const stepCalendar = document.getElementById('stepCalendar');
const stepFinal = document.getElementById('stepFinal');

yesBtn.addEventListener('click', () => {
  stepAsk.classList.remove('active');
  stepCalendar.classList.add('active');
  renderCalendar();
});

const today = new Date();
let viewYear = today.getFullYear();
let viewMonth = today.getMonth();
let chosenDateText = '';

function resetDateSelection() {
  chosenDateText = '';
  homeTicketDate.textContent = 'Choose after saying yes';
  homeTicketTime.textContent = 'Choose a time';
  document.getElementById('confirmDateBtn').disabled = true;
  document.getElementById('timeSelect').innerHTML =
    '<option value="" disabled selected>Choose a date first</option>';
}

document.getElementById('backToActivitiesBtn').addEventListener('click', () => {
  resetDateSelection();
  stepCalendar.classList.remove('active');
  stepAsk.classList.add('active');
});

document.getElementById('backToCalendarBtn').addEventListener('click', () => {
  stepFinal.classList.remove('active');
  stepCalendar.classList.add('active');
});

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const regularTimeOptions = [
  '4:30 PM (Afternoon Chill)',
  '6:00 PM (Night Market Vibes)',
  '7:00 PM (Evening Ice Cream)'
];

const hikingTimeOptions = [
  '7:00 AM (Morning Hike)',
  '8:30 AM (Sunny Trail)',
  '4:30 PM (Golden Hour Hike)'
];

function updateTimeOptions(cellDate) {
  const timeSelect = document.getElementById('timeSelect');
  timeSelect.innerHTML = '';

  if (cellDate.getDay() === 3) {
    const option = document.createElement('option');
    option.value = 'Before Church Fellowship';
    option.textContent = 'Before Church Fellowship';
    timeSelect.appendChild(option);
  } else {
    const timeOptions = selectedActivity === 'Going hiking together'
      ? hikingTimeOptions
      : regularTimeOptions;
    timeOptions.forEach((time, index) => {
      const option = document.createElement('option');
      option.value = time;
      option.textContent = time.replace(' (', ' — ').replace(')', '');
      option.selected = index === 1;
      timeSelect.appendChild(option);
    });
  }
}

function renderCalendar() {
  const label = document.getElementById('monthYearLabel');
  const grid = document.getElementById('calDays');
  label.textContent = `${monthNames[viewMonth]} ${viewYear}`;
  grid.innerHTML = '';

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('button');
    empty.type = 'button';
    empty.className = 'cal-day empty';
    empty.disabled = true;
    grid.appendChild(empty);
  }

  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(viewYear, viewMonth, d);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-day';
    btn.textContent = d;

    if (cellDate < startOfToday) {
      btn.classList.add('past');
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cal-day').forEach((c) => c.classList.remove('selected'));
        btn.classList.add('selected');
        chosenDateText = `${monthNames[viewMonth]} ${d}, ${viewYear}`;
        updateTimeOptions(cellDate);
        document.getElementById('confirmDateBtn').disabled = false;
      });
    }
    grid.appendChild(btn);
  }
}

document.getElementById('prevMonth').addEventListener('click', () => {
  viewMonth--;
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear--;
  }
  renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', () => {
  viewMonth++;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear++;
  }
  renderCalendar();
});

document.getElementById('confirmDateBtn').addEventListener('click', () => {
  const timeVal = document.getElementById('timeSelect').value;
  document.getElementById('finalActivity').textContent = selectedActivity;
  document.getElementById('finalDate').textContent = chosenDateText;
  document.getElementById('finalTime').textContent = timeVal;
  homeTicketActivity.textContent = selectedActivity;
  homeTicketDate.textContent = chosenDateText;
  homeTicketTime.textContent = timeVal;

  stepCalendar.classList.remove('active');
  stepFinal.classList.add('active');
});

const commentForm = document.getElementById('commentForm');
const commentInput = document.getElementById('commentInput');
const commentStatus = document.getElementById('commentStatus');
const finalComment = document.getElementById('finalComment');
const finalCommentRow = document.getElementById('finalCommentRow');

commentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const comment = commentInput.value.trim();

  if (!comment) {
    commentStatus.textContent = 'Write a little note before adding it to the ticket.';
    commentInput.focus();
    return;
  }

  finalComment.textContent = comment;
  finalCommentRow.hidden = false;
  commentStatus.textContent = 'Your comment has been added to the ticket ♥';
});

document.getElementById('restartBtn').addEventListener('click', () => {
  noDodges = 0;
  noScale = 1;
  yesScale = 1;
  noBtn.style.left = '';
  noBtn.style.top = '';
  noBtn.style.right = '22%';
  noBtn.style.transform = 'scale(1)';
  yesBtn.style.transform = 'scale(1)';
  teaseText.textContent = 'Choose wisely, Ling-ling 😊';
  chosenDateText = '';
  homeTicketDate.textContent = 'Choose after saying yes';
  homeTicketTime.textContent = 'Choose a time';
  commentInput.value = '';
  commentStatus.textContent = '';
  finalComment.textContent = '';
  finalCommentRow.hidden = true;
  document.getElementById('confirmDateBtn').disabled = true;
  document.getElementById('timeSelect').innerHTML =
    '<option value="" disabled selected>Choose a date first</option>';

  stepFinal.classList.remove('active');
  stepAsk.classList.add('active');
});
