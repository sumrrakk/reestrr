const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TodoDeploy", (mbuilder) => {
  const todo = mbuilder.contract("TodoList", []);
  return { todo };
});