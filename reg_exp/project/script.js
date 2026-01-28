const buttonEl = document.querySelector(".submit");
const buttonEl2 = document.querySelector(".revert");
const textAreaEl = document.querySelector("#form-input-area");
console.log(buttonEl);

let textAreaContent;

buttonEl.addEventListener("click", function (e) {
  e.preventDefault();
  textAreaContent = textAreaEl.value;
});

buttonEl2.addEventListener("click", function (e) {
  e.preventDefault();

  const result = replaceWords(textAreaContent, "hello", "Bye");

  textAreaEl.value = result;
});

function replaceWords(textContent, toReplaceWord, replacingWord) {
  let regex = new RegExp(toReplaceWord, "g");

  return textContent.replace(regex, replacingWord);
}
