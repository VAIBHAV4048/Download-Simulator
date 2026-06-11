let count = 0;
let seconds = 2;
let intv = setInterval(
  function () {
    if (count <= 99) {
      count++;
      document.querySelector(".progress-bar").style.width = `${count}%`;
      document.querySelector("#percentText").textContent = `${count}%`;
    } else {
      document.querySelector("h2").textContent = "Downloaded";
      clearInterval(intv);
    }
  },
  (seconds * 1000) / 100,
);
