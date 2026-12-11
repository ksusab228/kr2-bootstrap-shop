const drinkId = new URLSearchParams(location.search).get("drink");
const products = Array.from(document.querySelectorAll("[data-product]"));

if (products.length > 0) {
  const product = products.find((item) => item.dataset.product === drinkId) ?? products[0];

  for (const item of products) {
    item.hidden = item !== product;
  }

  document.title = product.querySelector("[data-product-name]").textContent + " · coffeeOK";
}

const orderForm = document.querySelector("#order-form");

if (orderForm) {
  const drinkSelect = document.querySelector("#order-drink");
  const summary = document.querySelector("#order-summary");
  const total = document.querySelector("#order-total");
  const status = document.querySelector("#order-status");

  if (Array.from(drinkSelect.options).some((option) => option.value === drinkId)) {
    drinkSelect.value = drinkId;
  }

  function updateSummary() {
    const drink = drinkSelect.selectedOptions[0];

    if (drink.value) {
      summary.textContent = drink.textContent + " · " + drink.dataset.volume + " мл";
      total.textContent = drink.dataset.price + " ₽";
    } else {
      summary.textContent = "Напиток ещё не выбран";
      total.textContent = "";
    }
  }

  drinkSelect.addEventListener("change", updateSummary);
  orderForm.addEventListener("input", () => status.replaceChildren());
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const alert = document.createElement("div");
    alert.className = "alert alert-success";
    alert.textContent = "Поля заполнены. Учебная заявка проверена в браузере.";
    status.replaceChildren(alert);
    status.scrollIntoView({ block: "nearest" });
  });

  updateSummary();
}

