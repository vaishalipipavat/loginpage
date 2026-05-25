import user from "../model/user.js";
import bcrypt from "bcryptjs";

// REGISTER
export const register = async (req, res) => {
  const { username, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const User = await user.create({
    username,
    email,
    password: hash,
  });
  console.log(User);

  res.redirect("/login");
};

// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  const User = await user.findOne({ email });

  if (!User) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, User.password);

  if (!isMatch) return res.send("Wrong Password");

  // ✅ COOKIE SET 
  res.cookie("userId", User._id);

  // ✅ ROLE BASED REDIRECT
  if (User.role === "admin") {
    return res.redirect("/admin");
  } else {
    return res.redirect("/dashboard");
  }
};

// LOGOUT
export const logout = (req, res) => {
  res.clearCookie("userId");
  res.redirect("/login");
};
