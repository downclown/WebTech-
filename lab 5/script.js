function calculate() {
  const price = document.getElementById("productPrice").value;
  let quantity = document.getElementById("productQuantity").value;

  document.getElementById("quantityError").innerHTML = "";
  document.getElementById("totalAmount").value = 0;
  document.getElementById("button").style.display = "none";

  if (quantity <= 0) {
    document.getElementById("quantityError").innerHTML =
      "Must have to select at least 1!";
  } else {
    document.getElementById("quantityError").innerHTML = "";

    const bill = price * quantity;
    document.getElementById("totalAmount").value = bill;

    document.getElementById("button").style.display = "block";
  }
}
