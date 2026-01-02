const router = require("express").Router();
const auth = require("../Middlewares/auth");
const role = require("../Middlewares/role");
const controller = require("../Controllers/studentController");

router.get("/assignments", auth, role("student"), controller.getPublishedAssignments);
router.post("/assignment/:id/submit", auth, role("student"), controller.submitAnswer);
router.get("/assignment/:id/submission", auth, role("student"), controller.getMySubmission);

module.exports = router;
