import dotenv from "dotenv";
import app from "./app";

dotenv.config();

app.get("/", (req, res) => {
  res.send("hello I am here.......");
});

app
  .listen(process.env.PORT, () => {
    console.log("your server is running");
  })
  .on("error", (e) => console.log(e));
