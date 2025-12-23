document.getElementById('showMoreBtn').addEventListener('click', function() {
  var more = document.getElementById('moreServices');
  if (more.style.display === 'none') {
    more.style.display = 'block';
  } else {
    more.style.display = 'none';
  }
});

var images = ['doctor.jpg', 'eye.jpg', 'hospital.jpg'];
var currentIndex = 0;

document.getElementById('nextBtn').addEventListener('click', function() {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById('slideImage').src = images[currentIndex];
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById('slideImage').src = images[currentIndex];
}, 1000);