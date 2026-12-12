// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract TodoList {
    struct Task {
        string content;
        bool completed;
        address owner;
    }

    Task[] public tasks;
    uint256 public taskCount;

    event TaskAdded(uint256 indexed id, string content, address indexed owner);
    event TaskToggled(uint256 indexed id, bool completed);

    modifier onlyOwner(uint256 _id) {
        require(_id < tasks.length, "Task does not exist");
        require(tasks[_id].owner == msg.sender, "Not task owner");
        _;
    }

    function addTask(string calldata _content) external {
        require(bytes(_content).length > 0, "Content cannot be empty");
        tasks.push(Task(_content, false, msg.sender));
        taskCount++;
        emit TaskAdded(taskCount - 1, _content, msg.sender);
    }

    function toggleTask(uint256 _id) external onlyOwner(_id) {
        tasks[_id].completed = !tasks[_id].completed;
        emit TaskToggled(_id, tasks[_id].completed);
    }

    function getTask(uint256 _id) external view returns (string memory, bool, address) {
        require(_id < tasks.length, "Task does not exist");
        Task memory t = tasks[_id];
        return (t.content, t.completed, t.owner);
    }

    function getTotalTasks() external view returns (uint256) {
        return taskCount;
    }
}