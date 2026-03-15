var btn = document.querySelector('.btn');
    var mydiv = document.querySelector('.mydiv');

    var colors = ["red","green","blue","yellow","black"];

    var i = 0;

    btn.addEventListener('click', () => {
      mydiv.style.background = colors[i];
      i++
    });