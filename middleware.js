module.exports.isLoggedIn = (req, res, next) => {
  const passportAuth = typeof req.isAuthenticated === "function" && req.isAuthenticated();
  const sessionAuth = !!req.session?.user;
  if (!passportAuth && !sessionAuth) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Please login to continue.");
    return res.redirect("/login");
  }
  next();
};