const express = require("express");
const router = express.Router();
const {getContacts, putContact, getContact, updateContact, deleteContact} = require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");

router.use(validateToken);

router.route("/").get(getContacts).post(putContact);

router.route("/:id").put(updateContact).get(getContact).delete(deleteContact);

module.exports = router;