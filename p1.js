const express = require("express")
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

const data = [
    { id: 1, name: "Abhishek" },
    { id: 2, name: "Bhuvan" },
    { id: 3, name: "Chetan" },
    { id: 4, name: "Deksha" },
];

app.get("/", (req, res) => {
    res.send("Home");
});

app.get("/api/data", (req, res) => {
    res.json(data);
});

app.post('/api/data', (req, res) => {
    const nItem = req.body;
    data.push(nItem);
    res.json(data);
});
app.listen(PORT, (err) => {
    if (err) console.log(err);
    console.log("Server running on port:", PORT);
});