 require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.5.15",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      acconts:"0xb96da270b2b622a8e20e232a7e1adac2483c9fedf0ab0a1db17c6b62b529fd36"
    }
  }
};
