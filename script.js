let checkBox = document.querySelector("input")
let monthlyPrice = document.querySelectorAll(".monthly-price")
let price = document.getElementsByClassName("price")

checkBox.addEventListener("click", check)

function check() {
  for (let i = 0; i < monthlyPrice.length; i++) {
    if (checkBox.checked == true) {
      monthlyPrice[i].style.display = "inline"
      price[i].style.display = "none"
    } else if (checkBox.checked == false) {
      monthlyPrice[i].style.display = "none"
      price[i].style.display = "inline"
    }
  }
}
