
const express = require("express");
const cors = require("cors");

const cardRoutes = require("./routes/cardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("Playing Card REST API Running");
});

app.use("/api/cards", cardRoutes);

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log("Server running on port 3000");
});
