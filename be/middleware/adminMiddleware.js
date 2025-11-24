export const adminOnly = (req, res, next) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }
    next();
  } catch (err) {
    console.error("adminOnly error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
