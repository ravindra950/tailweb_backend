const Assignment = require("../Models/Assignment");
const Submission = require("../Models/Submission");

exports.createAssignment = async (req, res) => {
  const assignment = await Assignment.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.status(201).json(assignment);
};

exports.publishAssignment = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  assignment.status = "Published";
  await assignment.save();
  res.json(assignment);
};

exports.publishAssignment = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);

  if (assignment.status !== "Draft")
    return res.status(400).json({ message: "Invalid state" });

  assignment.status = "Published";
  await assignment.save();
  res.json(assignment);
};


exports.completeAssignment = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  assignment.status = "Completed";
  await assignment.save();
  res.json(assignment);
};

exports.viewSubmissions = async (req, res) => {
  const submissions = await Submission.find({
    assignmentId: req.params.id
  }).populate("studentId", "name");
  res.json(submissions);
};
