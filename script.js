function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');

  // Update control panel
  document.querySelectorAll('.control-btn').forEach((btn) => {
    btn.classList.remove('active');
  });
}

// Auto-show welcome after splash
setTimeout(() => {
  showScreen('welcome');
}, 2000);

// Interactive Elements
document.addEventListener('click', function (e) {
  // Radio options
  if (e.target.closest('.radio-option')) {
    const parent = e.target.closest('.radio-group');
    parent.querySelectorAll('.radio-option').forEach((opt) => {
      opt.classList.remove('selected');
    });
    e.target.closest('.radio-option').classList.add('selected');
  }

  // Checkbox items
  if (e.target.closest('.checkbox-item')) {
    e.target.closest('.checkbox-item').classList.toggle('checked');
  }

  // Upload boxes
  if (
    e.target.closest('.upload-box') &&
    !e.target.closest('.upload-box').classList.contains('has-photo')
  ) {
    e.target.closest('.upload-box').classList.add('has-photo');
  }

  // Rating stars
  if (e.target.classList.contains('star')) {
    const stars = document.querySelectorAll('.star');
    const index = Array.from(stars).indexOf(e.target);
    stars.forEach((star, i) => {
      if (i <= index) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }
});

// Signature Canvas
const canvas = document.getElementById('signature-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let lastX = 0;
  let lastY = 0;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#1e293b';

  function startDrawing(e) {
    drawing = true;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    lastX = x;
    lastY = y;
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(e) {
    if (!drawing) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    lastX = x;
    lastY = y;
  }

  function stopDrawing() {
    drawing = false;
  }

  // Mouse events
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseout', stopDrawing);

  // Touch events
  canvas.addEventListener('touchstart', startDrawing);
  canvas.addEventListener('touchmove', draw);
  canvas.addEventListener('touchend', stopDrawing);
}

function clearSignature() {
  const canvas = document.getElementById('signature-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}
