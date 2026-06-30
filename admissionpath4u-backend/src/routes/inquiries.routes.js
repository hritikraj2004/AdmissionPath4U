const express = require("express");
const router = express.Router();
const inquiriesController = require("../controllers/inquiries.controller");

const adminAuth = (req, res, next) => {
  const adminKey = process.env.ADMIN_KEY;
  const providedKey = req.headers["x-admin-key"];
  if (!adminKey || providedKey !== adminKey) {
    return res.status(401).json({ success: false, error: "Unauthorized" });
  }
  next();
};

router.post("/", inquiriesController.createInquiry);
router.get("/", adminAuth, inquiriesController.getInquiries);
router.patch("/:id/status", adminAuth, inquiriesController.updateInquiryStatus);
router.delete("/:id", adminAuth, inquiriesController.deleteInquiry);

module.exports = router;
