const express = require("express");

const router = express.Router();

const{signup,login,  refreshTokenHandler,} = require("../controllers/authController");

router.post("/signup",signup);
router.post("/login", login);
router.post("/refresh", refreshTokenHandler);

module.exports = router;