const inputElement = document.querySelector(".slider__input");
const imageElement = document.querySelector(".slider__image");

inputElement.addEventListener("input", _.debounce((event) => {
    imageElement.style.width = `${event.target.value}px`;
  }, 400)
);

const boxElement = document.querySelector("#box");
const btnElement = document.querySelector("#btn_start");

btnElement.addEventListener("click", onMouseMove);

function onMouseMove() {
  document.addEventListener("mousemove", _.debounce((event) => {
      const x = event.clientX;
      const y = event.clientY;

      boxElement.style.left = `${x}px`;
      boxElement.style.top = `${y}px`;
    }, 100)
  );
}




