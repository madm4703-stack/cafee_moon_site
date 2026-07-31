/* =========================
   LOAD PRODUCTS
========================= */

let products =
JSON.parse(localStorage.getItem("products")) || [];

/* =========================
   ADD PRODUCT
========================= */

function addProduct(){

const name = document.getElementById("pname").value;
const price = document.getElementById("pprice").value;
const img = document.getElementById("pimg").value;

if(!name || !price || !img){
alert("Please fill all fields");
return;
}

const product = {
id: Date.now(),
name,
price: Number(price),
img
};

products.push(product);

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderProducts();

clearInputs();
}

/* =========================
   RENDER PRODUCTS
========================= */

function renderProducts(){

const list =
document.getElementById("productsList");

if(!list) return;

list.innerHTML = "";

products.forEach((p,index)=>{

const div =
document.createElement("div");

div.style.padding = "10px";
div.style.margin = "10px";
div.style.border = "1px solid #ccc";

div.innerHTML = `

<img src="${p.img}" width="80">

<h3>${p.name}</h3>

<p>$${p.price}</p>

<button onclick="deleteProduct(${index})">
Delete
</button>

`;

list.appendChild(div);

});

}

/* =========================
   DELETE PRODUCT
========================= */

function deleteProduct(index){

products.splice(index,1);

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderProducts();
}

/* =========================
   CLEAR INPUTS
========================= */

function clearInputs(){

document.getElementById("pname").value = "";
document.getElementById("pprice").value = "";
document.getElementById("pimg").value = "";

}

/* =========================
   INIT
========================= */

renderProducts();
