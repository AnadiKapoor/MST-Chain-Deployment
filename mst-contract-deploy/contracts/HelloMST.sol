// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract HelloMST {
    string public message = "Hello MST Blockchain!";

    function updateMessage(string calldata newMessage) external {
        message = newMessage;
    }
}
