import User from "../model/user.js";

// AUTH CHECK
export const isLoggedIn = async (req, res, next) => {
  const userId = req.cookies.userId;

  // ✅ Step 1: check if cookie exists
  if (!userId) {
    return res.redirect("/login");
  }

  try {
    const user = await User.findById(userId);

    // ✅ Step 2: check if user exists
    if (!user) {
      return res.redirect("/login");
    }

    req.user = user;
    next();
  } catch (error) {
    return res.redirect("/login"); // invalid ObjectId case
  }
};

// ADMIN CHECK
export const isAdmin = (req, res, next) => {
  console.log("USER:", req.user);
  if (req.user.role !== "admin") {
    return res.send("Access Denied");
  }
  next();
};
