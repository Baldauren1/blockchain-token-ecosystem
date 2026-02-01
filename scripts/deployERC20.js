const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);

  const MyToken = await hre.ethers.getContractFactory("MyToken");

  const initialSupply = hre.ethers.parseUnits("1000000", 18);

  const token = await MyToken.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("MyToken deployed to:", token.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

// Task 1: Implement & Deploy a Full ERC-20 Token
