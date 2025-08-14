const hre = require("hardhat");

async function main() {
  const HelloMST = await hre.ethers.getContractFactory("HelloMST");
  const contract = await HelloMST.deploy();

  const response = await contract.waitForDeployment();

  console.log(`Contract deployed at: ${await response.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
