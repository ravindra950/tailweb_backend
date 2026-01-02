const Assignment = require("../Models/Assignment");
const Submission = require("../Models/Submission");

// GET /student/assignments
exports.getPublishedAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      status: "Published",
      dueDate: { $gte: new Date() }
    });
    res.json(assignments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch assignments" });
  }
};

// GET /student/assignment/:id/submission
exports.getMySubmission = async (req, res) => {
  try {
    const submission = await Submission.findOne({
      assignmentId: req.params.id,
      studentId: req.user.id
    });

    if (!submission) {
      //  404 is fine if student hasn't submitted yet
      return res.status(404).json({ message: "Not submitted yet" });
    }

    res.json(submission);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch submission" });
  }
};

// POST /student/assignment/:id/submit
exports.submitAnswer = async (req, res) => {
  try {
    const submission = await Submission.create({
      assignmentId: req.params.id,
      studentId: req.user.id,
      answer: req.body.answer
    });

    res.status(201).json(submission);
  } catch (err) {
    //  Duplicate submission error
    if (err.code === 11000) {
      return res.status(409).json({ message: "Assignment already submitted" });
    }

    console.error(err);
    res.status(500).json({ message: "Submission failed" });
  }
};
