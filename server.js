const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const employeeRoutes = require("./routes/employeeRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7000;                                
                       
app.use(express.json());

app.use("/api", employeeRoutes);             

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1); // stop app if DB fails
  });



// try {
//   mongoose.connect(process.env.MONGO_URI);
//   app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
//   });
// } catch (err) {
//   console.error("MongoDB connection failed:", err.message);
//   process.exit(1); // stop app if DB fails
// }
