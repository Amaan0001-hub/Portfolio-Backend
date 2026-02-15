const express = require("express");
const { submitForm } = require("../controller/contactController");

const router = express.Router();

router.post("/contacts", submitForm);

module.exports = router;
