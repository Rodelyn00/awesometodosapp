const { getConnectedClient } = require("../database");

const getCollection = () => {
  const client = getConnectedClient();

  if (!client) {
    throw new Error("MongoDB not connected yet");
  }

  return client.db("todosdb").collection("todos");
};

module.exports = { getCollection };