const admin = require("firebase-admin");

function getAdminEmails() {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        ok: false,
        message: "Missing token.",
      });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = await admin.auth().verifyIdToken(token);

    req.user = decodedToken;

    return next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Unauthorized.",
    });
  }
}

function requireAdmin(req, res, next) {
  const adminEmails = getAdminEmails();
  const userEmail = req.user?.email?.toLowerCase();
  const hasAdminClaim = req.user?.admin === true;
  const hasAdminEmail = userEmail && adminEmails.includes(userEmail);

  if (!hasAdminClaim && !hasAdminEmail) {
    return res.status(403).json({
      ok: false,
      message: "Forbidden.",
    });
  }

  return next();
}

module.exports = {
  requireAdmin,
  verifyFirebaseToken,
};
