const form = document.querySelector("#task-form");
const input = document.querySelector("#task-name");
const list = document.querySelector("#tasks");
const empty = document.querySelector("#empty");
const status = document.querySelector("#status");

function renderTask(name) {
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");
  const remove = document.createElement("button");

  checkbox.type = "checkbox";
  text.textContent = name;
  label.append(checkbox, text);

  remove.type = "button";
  remove.className = "remove";
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", "Remove " + name);
  remove.addEventListener("click", () => {
    item.remove();
    empty.hidden = list.children.length > 0;
    status.textContent = "Task removed.";
    input.focus();
  });

  item.append(label, remove);
  list.append(item);
}

input.addEventListener("input", () => input.setCustomValidity(""));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.reset();
  const name = input.value.trim();
  if (!name) {
    input.setCustomValidity("Enter a task name.");
    input.reportValidity();
    return;
  }

  renderTask(name);
  empty.hidden = true;
  status.textContent = "Task added.";
  form.reset();
  input.focus();
});
