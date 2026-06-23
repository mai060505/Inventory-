function scrollToForm(){

document
.getElementById("add")
.scrollIntoView({
behavior:"smooth"
});

}

const form=document.getElementById("productForm");

form.addEventListener("submit",function(e){

e.preventDefault();

let product=document.getElementById("product").value;
let category=document.getElementById("category").value;
let stock=document.getElementById("stock").value;

let table=document.getElementById("inventoryTable");

let row=table.insertRow();

row.innerHTML=
`
<td>${table.rows.length+100}</td>
<td>${product}</td>
<td>${category}</td>
<td>${stock}</td>
<td class="available">Available</td>
`;

alert("Product Added Successfully!");

form.reset();

});

function searchProduct(){

let input=document.getElementById("search").value.toUpperCase();

let table=document.getElementById("inventoryTable");

let tr=table.getElementsByTagName("tr");

for(let i=1;i<tr.length;i++){

let td=tr[i].getElementsByTagName("td")[1];

if(td){

let txt=td.textContent;

tr[i].style.display=
txt.toUpperCase().indexOf(input)>-1
?
""
:
"none";

}

}

}