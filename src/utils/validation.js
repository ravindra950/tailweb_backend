exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format"
    });
  }

  next();
};

exports.validateAssignment = (req, res, next) => {
  const { title, description, dueDate } = req.body;

  if (!title || !description || !dueDate) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  if (new Date(dueDate) < new Date()) {
    return res.status(400).json({
      message: "Due date must be a future date"
    });
  }

  next();
};

exports.validateSubmission = (req, res, next) => {
  const { answer } = req.body;

  if (!answer || answer.trim().length < 10) {
    return res.status(400).json({
      message: "Answer must be at least 10 characters long"
    });
  }

  next();
};
