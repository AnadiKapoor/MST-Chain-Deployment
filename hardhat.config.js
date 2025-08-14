require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();
require("@nomicfoundation/hardhat-verify");

module.exports = {
  solidity: "0.8.17",
  networks: {
    testnet: {
      url: "https://testnetrpc.mstblockchain.com",
      chainId: 4545,
      accounts: [process.env.PRIVATE_KEY],
    },
    mainnet: {
      url: "https://mariorpc.mstblockchain.com",
      chainId: 4646,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};
