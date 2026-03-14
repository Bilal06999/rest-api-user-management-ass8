const express = require("express");
const userRoutes = require("./routes/userRoutes");
const path = require("path");

const app = express();
app.use(express.json());
// app.use(express.static(path.join(__dirname), "public"))
app.use(express.static("public"))

// Routes
app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});