price = 500;

function calculateTotal() {
  const quantity = document.getElementById("quantity").value;

  let valid = false;

  if (quantity <= 0) {
    alert("Provide proper Quantity!");
  }

  let totalP = quantity * 500;

  document.getElementById("totalPrice").innerHTML = totalP + "TK";

  if (totalP >= 2000) {
    document.getElementById("coupon").innerHTML =
      "Congrats you're eligible for coupon!";
  } else {
    document.getElementById("coupon").innerHTML = "";
  }

  checkout(totalP);

  return false;
}

function checkout(price) {
  document.getElementById("totalCost").innerHTML = price;

  const delivery = document.getElementById("delivery").value;
  if (delivery === "inside") {
    document.getElementById("totalCost").innerHTML = price + 60;
  } else if (delivery === "outside") {
    document.getElementById("totalCost").innerHTML = price + 200;
  } else {
    document.getElementById("totalCost").innerHTML = price;
  }
}

function showButton() {
  document.getElementById("button").style.display = "block";
}
