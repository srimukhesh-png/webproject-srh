function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelector(`[onclick="showPage('${id}')"]`).classList.add('active');
}

function generateSticker() {
  var name = document.getElementById('nameInput').value.trim();
  if (!name) return;

  var canvas = document.getElementById('stickerCanvas');
  var ctx = canvas.getContext('2d');
  canvas.width = 400;
  canvas.height = 400;

  ctx.fillStyle = '#0f0f0f';
  ctx.fillRect(0, 0, 400, 400);

  var grad = ctx.createRadialGradient(200, 180, 40, 200, 180, 140);
  grad.addColorStop(0, '#FC5C01');
  grad.addColorStop(1, '#cc4400');

  ctx.beginPath();
  ctx.arc(200, 180, 140, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = "bold 48px Arial Black";
  ctx.textAlign = 'center';
  ctx.fillText('SRH', 200, 170);

  ctx.font = "bold 20px Arial Black";
  ctx.fillText('ORANGE ARMY', 200, 200);

  ctx.fillStyle = '#FC5C01';
  ctx.font = "bold 32px Arial Black";
  ctx.fillText(name.toUpperCase(), 200, 360);

  ctx.strokeStyle = '#FC5C01';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 380, 380);

  canvas.classList.add('show');
  document.getElementById('downloadBtn').classList.add('show');
}

function downloadSticker() {
  var canvas = document.getElementById('stickerCanvas');
  var name = document.getElementById('nameInput').value.trim();
  var link = document.createElement('a');
  link.download = 'srh-sticker-' + name + '.png';
  link.href = canvas.toDataURL();
  link.click();
}