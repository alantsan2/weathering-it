// Weather particle builder
// Creates HTML elements and adds them to the weather layer div
// This runs every time the tier changes
function buildWeatherLayer(tierId) {
  var layer = document.getElementById('weatherLayer');
  layer.innerHTML = ''; // clear old weather elements

  if (tierId === 'stormy') {

    // Lightning: a full-screen white div that flashes
    var lightning = document.createElement('div');
    lightning.className = 'lightning';
    layer.appendChild(lightning);

    // Dark heavy clouds
    for (var i = 0; i < 7; i++) {
      var cloud = document.createElement('div');
      cloud.className = 'cloud';
      var width = 150 + Math.random() * 100;
      cloud.style.width = width + 'px';
      cloud.style.height = (width * 0.4) + 'px';
      cloud.style.top = (2 + i * 8) + '%';
      cloud.style.animationDuration = (25 + Math.random() * 15) + 's';
      cloud.style.animationDelay = (-i * 8) + 's';
      cloud.style.background = 'rgba(80,80,120,0.5)';
      cloud.style.opacity = '0.8';
      layer.appendChild(cloud);
    }

    // Heavy rain: 80 tall thin drops falling fast
    for (var i = 0; i < 80; i++) {
      var drop = document.createElement('div');
      drop.className = 'drop';
      drop.style.height = (18 + Math.random() * 14) + 'px';
      drop.style.left = (Math.random() * 100) + '%';
      drop.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
      drop.style.animationDelay = (Math.random() * 1) + 's';
      drop.style.background = 'rgba(150,180,255,0.55)';
      layer.appendChild(drop);
    }
  }

  if (tierId === 'rainy') {

    // Moderate rain: 55 drops, slower than stormy
    for (var i = 0; i < 55; i++) {
      var drop = document.createElement('div');
      drop.className = 'drop';
      drop.style.height = (14 + Math.random() * 10) + 'px';
      drop.style.left = (Math.random() * 100) + '%';
      drop.style.animationDuration = (0.7 + Math.random() * 0.6) + 's';
      drop.style.animationDelay = (Math.random() * 1.5) + 's';
      drop.style.background = 'rgba(160,200,255,0.5)';
      layer.appendChild(drop);
    }

    // 5 clouds
    for (var i = 0; i < 5; i++) {
      var cloud = document.createElement('div');
      cloud.className = 'cloud';
      var width = 120 + Math.random() * 80;
      cloud.style.width = width + 'px';
      cloud.style.height = (width * 0.4) + 'px';
      cloud.style.top = (5 + i * 12) + '%';
      cloud.style.animationDuration = (40 + Math.random() * 20) + 's';
      cloud.style.animationDelay = (-i * 12) + 's';
      cloud.style.opacity = '0.25';
      layer.appendChild(cloud);
    }
  }

  if (tierId === 'neutral') {

    // 4 clouds
    for (var i = 0; i < 4; i++) {
      var cloud = document.createElement('div');
      cloud.className = 'cloud';
      var width = 100 + Math.random() * 120;
      cloud.style.width = width + 'px';
      cloud.style.height = (width * 0.38) + 'px';
      cloud.style.top = (8 + i * 10) + '%';
      cloud.style.animationDuration = (50 + Math.random() * 30) + 's';
      cloud.style.animationDelay = (-i * 15) + 's';
      cloud.style.background = 'rgba(255,255,255,0.3)';
      cloud.style.opacity = '0.5';
      layer.appendChild(cloud);
    }
  }

  if (tierId === 'sunny') {

    // The sun: a glowing circle in the top right corner
    var sun = document.createElement('div');
    sun.className = 'sun';
    layer.appendChild(sun);

    // 2 clouds
    for (var i = 0; i < 2; i++) {
      var cloud = document.createElement('div');
      cloud.className = 'cloud';
      var width = 90 + Math.random() * 60;
      cloud.style.width = width + 'px';
      cloud.style.height = (width * 0.35) + 'px';
      cloud.style.top = (15 + i * 18) + '%';
      cloud.style.animationDuration = (60 + Math.random() * 30) + 's';
      cloud.style.animationDelay = (-i * 20) + 's';
      cloud.style.background = 'rgba(255,255,255,0.45)';
      cloud.style.opacity = '0.55';
      layer.appendChild(cloud);
    }
  }
}

export { buildWeatherLayer };
