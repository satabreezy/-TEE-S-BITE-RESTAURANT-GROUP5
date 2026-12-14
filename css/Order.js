// Restaurant WhatsApp number: country code first, no + and no spaces
const WHATSAPP_NUMBER = "23234373836";

// Names and prices of the dishes
const names = {
  chicken: "Grilled Chicken",
  burger: "Beef Burger",
  rice: "Fried Rice",
  pizza: "Chicken Pizza",
};

const prices = {
  chicken: 200,
  burger: 120,
  rice: 150,
  pizza: 250,
};

// How many of each dish the customer chose
const amounts = {
  chicken: 0,
  burger: 0,
  rice: 0,
  pizza: 0,
};

// Runs when the + or - button is pressed
function changeAmount(dish, step) {
  amounts[dish] = amounts[dish] + step;

  // Never go below 0 or above 20
  if (amounts[dish] < 0) {
    amounts[dish] = 0;
  }
  if (amounts[dish] > 20) {
    amounts[dish] = 20;
  }

  updateSummary();
}

// Shows the numbers and the total
function updateSummary() {
  let total = 0;
  let listHtml = "";

  for (let dish in amounts) {
    // Show the number on the dish
    document.getElementById("amount-" + dish).textContent = amounts[dish];

    // Give the dish the orange border when it is chosen
    const row = document.getElementById("row-" + dish);
    if (amounts[dish] > 0) {
      row.classList.add("active");
    } else {
      row.classList.remove("active");
    }

    // Add a line to the dark box
    if (amounts[dish] > 0) {
      const lineTotal = amounts[dish] * prices[dish];
      total = total + lineTotal;
      listHtml =
        listHtml +
        "<li><span>" +
        amounts[dish] +
        " × " +
        names[dish] +
        "</span><span>le " +
        lineTotal +
        "</span></li>";
    }
  }

  if (listHtml === "") {
    listHtml = '<li class="empty">Nothing added yet.</li>';
  }

  document.getElementById("summaryList").innerHTML = listHtml;
  document.getElementById("total").textContent = "le " + total;
}

// Hides the address box when Pickup is chosen
function toggleAddress() {
  const type = document.querySelector('input[name="type"]:checked').value;
  const box = document.getElementById("addressField");

  if (type === "Pickup") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Runs when Confirm order is pressed
function sendOrder(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();
  const type = document.querySelector('input[name="type"]:checked').value;

  // Work out the total and the list of dishes
  let total = 0;
  let dishLines = "";
  for (let dish in amounts) {
    if (amounts[dish] > 0) {
      total = total + amounts[dish] * prices[dish];
      dishLines = dishLines + "- " + amounts[dish] + " x " + names[dish] + "\n";
    }
  }

  // Check that everything is filled in
  if (total === 0) {
    alert("Please add at least one dish.");
    return;
  }
  if (name === "" || phone === "") {
    alert("Please enter your name and phone number.");
    return;
  }
  if (type === "Delivery" && address === "") {
    alert("Please enter your delivery address.");
    return;
  }

  // Write the WhatsApp message
  let message = "New order from Tee's Bite website\n\n";
  message = message + dishLines + "\n";
  message = message + "Total: le " + total + "\n";
  message = message + "Name: " + name + "\n";
  message = message + "Phone: " + phone + "\n";
  message = message + "Type: " + type + "\n";
  if (type === "Delivery") {
    message = message + "Address: " + address + "\n";
  }
  if (notes !== "") {
    message = message + "Notes: " + notes + "\n";
  }

  // Open WhatsApp with the message ready to send
  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message),
    "_blank",
  );
}
