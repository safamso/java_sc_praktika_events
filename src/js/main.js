
const nameInputElement = document.getElementById("nameInput");
const priceInputElement = document.getElementById("priceInput");
const addBtnElement = document.getElementById("addBtn");
const tBodyElement = document.getElementById("tBody");
const totalPriceElement = document.getElementById("totalPrice");
const addModalElement = document.getElementById("addModal");
const showBtnElement = document.getElementById("showBtn");
const hideBtnElement = document.getElementById("hideBtn")
const searchInputElement = document.getElementById("searchInput");

let totalPrice = 0;//------Qiymətin cəmlənməsi Burdan başlayır----///
let products = [];//----Məhsulları bu massivdə toplayırıq--//
//------------Əlavə et Menyu----//
addBtnElement.addEventListener("click", function () {
    if (nameInputElement.value != "" && priceInputElement.value != "") {
        products.push({
            name: nameInputElement.value,
            price: priceInputElement.value
        })
        tBodyElement.innerHTML = "";
        for (let i = 0; i < products.length; ++i) {
            tBodyElement.innerHTML += `
    <tr>
      <th scope="row">${i + 1}</th>
      <td>${products[i].name}</td>
      <td>${products[i].price} ₼</td>
 </tr>`

        }
        totalPrice += Number(priceInputElement.value);
        totalPriceElement.innerText = totalPrice + "₼"
        nameInputElement.value = "";
        priceInputElement.value = "";
    }
    addModalElement.classList.add("d-none");

})
//------------Əlavə et Menyusunun ekranda açılması----//
showBtnElement.addEventListener("click", function () {
    addModalElement.classList.remove("d-none");
    // addModalElement.classList.add("d-flex");
})
//------------Əlavə et Menyusunun ekranda gizlədilməsi----//
hideBtnElement.addEventListener("click", function () {
    addModalElement.classList.add("d-none");
})
//------------Axtarış səhifəsi----//
searchInputElement.addEventListener("input", function () {
    let temp = [];
    let query = searchInputElement.value;
    //-------Aşağıda axtarış üzrə hərfləri kiçik edirik---///
    for (i = 0; i < products.length; ++i) {
        if (products[i].name.toLowerCase().includes(query.toLowerCase())) {
            temp.push(products[i]);//----Procuct massivindəki elemntləri temp-ə push edirik sonra axratış edəndə onun içərisindən seçib ekrana əlavə edirik---//
        }
    }
    let totalPrice = 0;//----Axtarışda çıxan malların ümumi qiyməti-----//
    tBodyElement.innerHTML = "";//----Bu bölmədə əlavə etdikdən sonra inputun içərisini  silirik--//
    for (let i = 0; i < temp.length; ++i) {//---burda Axtarış etdiyimiz mehsullar ekranda göstərilir--///
        tBodyElement.innerHTML += `
    <tr>
      <th scope="row">${i + 1}</th>
      <td>${temp[i].name}</td>
      <td>${temp[i].price} ₼</td>
 </tr>`
        totalPrice += Number(temp[i].price); //----Axtarışda çıxan malların ümumi qiyməti-----//
        totalPriceElement.innerText = totalPrice + "₼" //----Axtarışda çıxan malların ümumi qiyməti-----//
    }
})






window.addEventListener("rezise", function () {
    console.log("Ekran");

})