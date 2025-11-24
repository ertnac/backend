const express = require("express");
const router = express.Router();

const {createInquiry, getInquiries} = require("../controllers/inquiriesController");

router.post("/inquiries", createInquiry);
router.get("/inquiries", getInquiries);

module.exports = router;