const { ethers } = require("hardhat");

async function main() {
  // Get amount from environment variable
  const amountWei = process.env.AMOUNT_WEI;

  if (!amountWei) {
    console.error("Usage: AMOUNT_WEI=<amount_in_wei> npx hardhat run scripts/sendToContract.js");
    console.error("Example: AMOUNT_WEI=100000000000000000 npx hardhat run scripts/sendToContract.js");
    process.exit(1);
  }

  // Validate that amount is a valid number
  if (isNaN(amountWei) || BigInt(amountWei) <= 0) {
    console.error("Error: Amount must be a positive number in wei");
    process.exit(1);
  }

  const [signer] = await ethers.getSigners();

  // Get the deployed contract address from deployments
  const { deployments } = require("hardhat");
  const stakerDeployment = await deployments.get("Staker");
  const contractAddress = stakerDeployment.address;

  console.log("Sending ETH to Staker contract...");
  console.log("From:", signer.address);
  console.log("To:", contractAddress);
  console.log("Amount:", amountWei, "wei");
  console.log("Amount in ETH:", ethers.formatEther(amountWei));

  // Check signer balance first
  const signerBalance = await ethers.provider.getBalance(signer.address);
  console.log("Signer balance:", ethers.formatEther(signerBalance), "ETH");

  if (BigInt(signerBalance) < BigInt(amountWei)) {
    console.error("Error: Insufficient balance to send", ethers.formatEther(amountWei), "ETH");
    process.exit(1);
  }

  const tx = await signer.sendTransaction({
    to: contractAddress,
    value: amountWei,
  });

  console.log("Transaction sent, hash:", tx.hash);
  console.log("Waiting for confirmation...");

  await tx.wait();
  console.log("Transaction confirmed!");

  // Check the contract balance after
  const contractBalance = await ethers.provider.getBalance(contractAddress);
  console.log("Contract balance after:", ethers.formatEther(contractBalance), "ETH");

  // Check the sender's balance in the staker contract
  const staker = await ethers.getContractAt("Staker", contractAddress);
  const stakerBalance = await staker.balances(signer.address);
  console.log("Sender's staked balance:", ethers.formatEther(stakerBalance), "ETH");
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
