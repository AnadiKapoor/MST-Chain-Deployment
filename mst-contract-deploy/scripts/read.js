const { ethers } = require("hardhat");

async function main() {
  const HelloMST = await hre.ethers.getContractFactory("HelloMST");
  const contract = await HelloMST.attach(
    "0x58702C045986a698D7b02bb2206aBc3396053C9a"
  );

  console.log("----------------------------------------");
  console.log("Message:", await contract.message());
  console.log("----------------------------------------");

  // console.log(`Contract deployed at: ${await response.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
