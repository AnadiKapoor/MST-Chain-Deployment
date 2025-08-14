const { ethers } = require("hardhat");

async function main() {
  const HelloMST = await hre.ethers.getContractFactory("HelloMST");
  const contract = await HelloMST.attach(
    "0x58702C045986a698D7b02bb2206aBc3396053C9a"
  );

  const tx = await contract.updateMessage("New Message");
  const receipt = await tx.wait();

  console.log("----------------------------------------");
  console.log("Update Message Tx Hash:", receipt.hash);
  console.log("----------------------------------------");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
