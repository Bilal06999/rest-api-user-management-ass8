let users = [
  { id: 1, name: "Ali", email: "ali@example.com" },
  { id: 2, name: "Ahmed", email: "ahmed@example.com" }
];

// GET all users
exports.getUsers = (req, res) => {
  res.json(users);
};

// GET single user
exports.getUserById = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// POST new user
exports.createUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT update user
exports.updateUser = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json(user);
};

// DELETE user
exports.deleteUser = (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ message: "User deleted successfully" });
};