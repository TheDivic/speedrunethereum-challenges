// SPDX-License-Identifier: MIT
pragma solidity 0.8.20; //Do not change the solidity version as it negatively impacts submission grading

import "hardhat/console.sol";

import "./ExampleExternalContract.sol";

contract Staker {
    ExampleExternalContract public exampleExternalContract;

    // Event declarations
    event Stake(address indexed staker, uint256 amount);

    constructor(address exampleExternalContractAddress) {
        exampleExternalContract = ExampleExternalContract(exampleExternalContractAddress);
    }

    // State variables

    // Mapping to track balances of each staker
    mapping(address => uint256) public balances;

    // Threshold for the contract to be complete`
    uint256 public constant threshold = 1 ether;

    // Deadline for the contract to be complete
    uint256 public deadline = block.timestamp + 72 hours;

    bool public openForWithdraw = false;

    modifier notCompleted() {
        require(!exampleExternalContract.completed(), "Contract is already completed");
        _;
    }

    // Collect funds in a payable `stake()` function and track individual `balances` with a mapping:
    // (Make sure to add a `Stake(address,uint256)` event and emit it for the frontend `All Stakings` tab to display)
    function stake() public payable {
        console.log("Staking %s from %s", msg.value, msg.sender);
        balances[msg.sender] += msg.value;
        emit Stake(msg.sender, msg.value);
    }

    function execute() public notCompleted {
        console.log("Calling execute by %s", msg.sender);
        console.log("Deadline: %s, Current time: %s", deadline, block.timestamp);
        console.log("Threshold: %s, Contract balance: %s", threshold, address(this).balance);
        console.log("ExampleExternalContract.completed: %s", exampleExternalContract.completed());

        // After some `deadline` allow anyone to call an `execute()` function
        // If the deadline has passed and the threshold is met, it should call `exampleExternalContract.complete{value: address(this).balance}()`
        if (block.timestamp > deadline && address(this).balance >= threshold && !exampleExternalContract.completed()) {
            // send funds to the exampleExternalContract
            console.log(
                "Sending funds (%s) to the exampleExternalContract at %s",
                address(this).balance,
                address(exampleExternalContract)
            );

            exampleExternalContract.complete{ value: address(this).balance }();
        } else if (block.timestamp > deadline && address(this).balance < threshold) {
            console.log("Opening for withdraw by %s", msg.sender);
            openForWithdraw = true;
        }
    }

    // Add a `timeLeft()` view function that returns the time left before the deadline for the frontend
    function timeLeft() public view returns (uint256) {
        if (block.timestamp >= deadline) {
            return 0;
        }
        return deadline - block.timestamp;
    }

    function withdraw() public notCompleted {
        require(openForWithdraw, "Withdraw is not open");
        require(balances[msg.sender] > 0, "No balance to withdraw");

        uint256 balance = balances[msg.sender];
        console.log("Withdrawing %s from %s", balance, msg.sender);
        balances[msg.sender] = 0;
        (bool send, ) = msg.sender.call{ value: balance }("");
        require(send, "Failed to withdraw");
        // emit Withdraw(msg.sender, balance);
    }

    // Add the `receive()` special function that receives eth and calls stake()
    receive() external payable {
        stake();
    }
}
