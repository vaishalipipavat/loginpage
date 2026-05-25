import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./config.js";
import path from "path";
import router from "./routes/authroutes.js";
const app = express();
import { fileURLToPath } from "url";
connectDB();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use("/", router);

app.listen(4000, () => {
  console.log("Server running on port 4000");
});