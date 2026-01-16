// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract piggyBank {
    address public owner;

    uint256 public unlockTime;

    constructor(uint256 _unlockTime) {
        owner = msg.sender;
        unlockTime = block.timestamp + (_unlockTime * 1 days);
    }

    receive() external payable {}

    function Fund() public payable {
        require(msg.value > 0, "Get some money poor guy.");
    }

    function Withdraw() public {
        require(msg.sender == owner, "You are not the owner");
        require(block.timestamp >= unlockTime, "The time hasn't ended yet");
        uint256 balance = address(this).balance;
        require(balance > 0, "Theres no money!");
        (bool success, ) = msg.sender.call{value: balance}("");
        require(success, "Transfer failed");
    }
}
