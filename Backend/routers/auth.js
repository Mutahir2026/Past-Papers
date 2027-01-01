// Load the tools
const express = require("express");                 // web server
const session = require("express-session");         // remembers who logged in
const bcrypt = require("bcrypt");                   // checks hashed passwords
const rateLimit = require("express-rate-limit");    // limits repeated tries

// Share this setup with your server file; it receives your app and database
module.exports = function setupAuth(app, pool) {
  // Is this the live website?
  const isProd = process.env.NODE_ENV === "production";
  // Trust Render's proxy, so secure cookies work
  if (isProd) app.set("trust proxy", 1);

  // Let the server read JSON sent by the browser
  app.use(express.json());
  // Turn on sessions
  app.use(session({
    secret: process.env.SESSION_SECRET,   // key that signs the cookie
    resave: false,                        // don't re-save unchanged sessions
    saveUninitialized: false,             // no session until something is stored
    // Cookie: hidden from page scripts, limited from other sites,
    // HTTPS only when live, expires after 2 hours
    cookie: { httpOnly: true, sameSite: "lax", secure: isProd, maxAge: 2 * 60 * 60 * 1000 }
  }));

  // Allow 10 login tries per 15 minutes from one IP address
  const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,        // 15 minutes
  limit: 3,                        // 3 tries
  skipSuccessfulRequests: true,    // only failed logins count
  message: { error: "Too many attempts. Try again in 15 minutes." }
});
  // Runs when someone tries to log in
  app.post("/login", limiter, async (req, res) => {
    try {                                               // catch errors below
      const { email, password } = req.body;             // get what was typed
      // Stop if a field is empty (400 = bad request)
      if (!email || !password) return res.status(400).json({ error: "Fill both fields" });

      // Find the admin with this email; ? blocks SQL injection
      const [rows] = await pool.execute("SELECT * FROM admins WHERE email = ?", [email]);
      // True only if the admin exists and the password matches
      const ok = rows[0] && await bcrypt.compare(password, rows[0].password_hash);
      // Otherwise refuse (401 = not logged in)
      if (!ok) return res.status(401).json({ error: "Wrong email or password" });

      // Make a fresh session ID, which is safer
      req.session.regenerate(err => {
        if (err) return res.status(500).json({ error: "Login failed" });  // it failed
        req.session.adminId = rows[0].id;               // remember this admin
        res.json({ ok: true });                         // report success
      });
    } catch (err) {                                     // something broke
      console.error(err);                               // show it in server logs
      res.status(500).json({ error: "Server error" });  // tell the browser
    }
  });

  // Log out by deleting the session
  app.post("/logout", (req, res) => {
    req.session.destroy(() => res.json({ ok: true }));
  });

  // The guard for admin-only routes
  return function requireAdmin(req, res, next) {
    // No admin in the session? Block the request
    if (!req.session.adminId) return res.status(401).json({ error: "Log in first" });
    next();                                             // otherwise continue
  };
};