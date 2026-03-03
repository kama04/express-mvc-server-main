function getUsers(req, res) {
  res.type("text").send("Get users route");
}

function postUsers(req, res) {
  res.type("text").send("Post users route");
}
function getUserById(req, res) {
  const { id } = req.params;
  res.type("text").send(`Get user by Id route: ${id}`);
}

function putUserById(req, res) {
  const { id } = req.params;
  res.type("text").send(`Put user by Id route: ${id}`);
}

function deleteUserById(req, res) {
  const { id } = req.params;
  res.type("text").send(`Delete user by Id route: ${id}`);
}

module.exports = {
  getUsers,
  postUsers,
  getUserById,
  putUserById,
  deleteUserById,
};
