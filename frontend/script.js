const API = "http://localhost:5005";

async function loadItems() {

    const low = document.getElementById("lowstock").checked;

    const res = await fetch(
        low ? API + "/items?lowstock=true" : API + "/items"
    );

    const data = await res.json();

    let html = "";

    data.forEach(item => {

        html += `
<tr>

<td>${item.name}</td>

<td>${item.quantity}</td>

<td>₹${item.price}</td>

<td>

<button onclick="changeQty(${item.id},-1)">-</button>

<button onclick="changeQty(${item.id},1)">+</button>

<button onclick="restock(${item.id})">Restock</button>

<button onclick="deleteItem(${item.id})">Delete</button>

</td>

</tr>
`;

    });

    document.getElementById("table").innerHTML = html;

}

async function addItem() {

    await fetch(API + "/items", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            name: document.getElementById("name").value,

            quantity: Number(document.getElementById("quantity").value),

            price: Number(document.getElementById("price").value),

            low_stock_threshold: Number(document.getElementById("threshold").value)

        })

    });

    loadItems();

}

async function changeQty(id, amount) {

    await fetch(API + "/items/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            amount
        })

    });

    loadItems();

}

async function restock(id) {

    let qty = prompt("Enter Restock Quantity");

    if (!qty) return;

    await fetch(API + "/items/" + id, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            quantity: Number(qty)
        })

    });

    loadItems();

}

async function deleteItem(id) {

    await fetch(API + "/items/" + id, {

        method: "DELETE"

    });

    loadItems();

}

loadItems();