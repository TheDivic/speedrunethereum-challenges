pragma solidity 0.8.20; //Do not change the solidity version as it negatively impacts submission grading
// SPDX-License-Identifier: MIT

import "@openzeppelin/contracts/access/Ownable.sol";
import "./YourToken.sol";
import "hardhat/console.sol";

contract Vendor is Ownable {
    event BuyTokens(address buyer, uint256 amountOfETH, uint256 amountOfTokens);
    event SellTokens(address seller, uint256 amountOfTokens, uint256 amountOfETH);

    uint256 public constant tokensPerEth = 100;

    YourToken public yourToken;

    constructor(address tokenAddress) Ownable(msg.sender) {
        yourToken = YourToken(tokenAddress);
    }

    // ToDo: create a payable buyTokens() function:
    function buyTokens() public payable {
        uint256 tokensToBuy = msg.value * tokensPerEth;
        yourToken.transfer(msg.sender, tokensToBuy);
        emit BuyTokens(msg.sender, msg.value, tokensToBuy);
    }

    // ToDo: create a withdraw() function that lets the owner withdraw ETH
    function withdraw() public onlyOwner {
        payable(msg.sender).transfer(address(this).balance);
    }

    // 🔥 _amount is in the lowest denomination of the token (10^18)
    function sellTokens(uint256 _amount) public {
        console.log("transfer %s tokens from %s to vendor", _amount, msg.sender);
        yourToken.transferFrom(msg.sender, address(this), _amount);

        uint256 weiToReturn = _amount / tokensPerEth;
        console.log("transfer %s wei from vendor to %s", weiToReturn, msg.sender);
        payable(msg.sender).transfer(weiToReturn);

        emit SellTokens(msg.sender, _amount, weiToReturn);
    }
}
