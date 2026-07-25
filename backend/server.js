const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let items = [];
let id = 1;

// Add Item
app.post("/items", (req, res) => {

    const { name, quantity, price, low_stock_threshold } = req.body;

    if (!name || quantity < 0 || price < 0) {
        return res.status(400).json({
            message: "Invalid Data"
        });
    }

    const item = {
        id: id++,
        name,
        quantity,
        price,
        low_stock_threshold
    };

    items.push(item);

    res.json(item);

});

// Get Items

app.get("/items", (req, res) => {

    if (req.query.lowstock === "true") {

        return res.json(
            items.filter(i => i.quantity < i.low_stock_threshold)
        );

    }

    res.json(items);

});

// Get Single

app.get("/items/:id", (req, res) => {

    const item = items.find(i => i.id == req.params.id);

    if (!item)
        return res.status(404).json({
            message: "Not Found"
        });

    res.json(item);

});

// Update Quantity

app.put("/items/:id", (req, res) => {

    const item = items.find(i => i.id == req.params.id);

    if (!item)
        return res.status(404).json({
            message: "Not Found"
        });

    item.quantity += req.body.amount;

    if (item.quantity < 0)
        item.quantity = 0;

    res.json(item);

});

// Restock

app.patch("/items/:id", (req, res) => {

    const item = items.find(i => i.id == req.params.id);

    if (!item)
        return res.status(404).json({
            message: "Not Found"
        });

    item.quantity += req.body.quantity;

    res.json(item);

});

// Delete

app.delete("/items/:id", (req, res) => {

    items = items.filter(i => i.id != req.params.id);

    res.json({
        message: "Deleted"
    });

});

const PORT = 5005;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});