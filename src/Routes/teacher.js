const router = require("express").Router();
const auth = require("../Middlewares/auth");
const role = require("../Middlewares/role");
const controller = require("../Controllers/teacherController");
const Assignment = require("../Models/Assignment"); 

router.post("/assignment", auth, role("teacher"), controller.createAssignment);
router.patch("/assignment/:id/publish", auth, role("teacher"), controller.publishAssignment);
router.patch("/assignment/:id/complete", auth, role("teacher"), controller.completeAssignment);
router.get("/assignment/:id/submissions", auth, role("teacher"), controller.viewSubmissions);

router.get("/assignments", auth, role("teacher"), async (req, res) => {
  try {
    const assignments = await Assignment.find({ createdBy: req.user.id });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
