const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Gas Comparison: MyToken vs MyTokenOptimized", function () {
  let owner, user;
  let token, tokenOptimized;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    token = await MyToken.deploy(ethers.parseEther("1000"));
    await token.waitForDeployment();

    const MyTokenOptimized = await ethers.getContractFactory("MyTokenOptimized");
    tokenOptimized = await MyTokenOptimized.deploy(ethers.parseEther("1000"));
    await tokenOptimized.waitForDeployment();
  });

  it("Mint gas comparison", async function () {
    await token.mint(user.address, ethers.parseEther("10"));
    await tokenOptimized.mint(user.address, ethers.parseEther("10"));
  });

  it("Transfer gas comparison", async function () {
    await token.transfer(user.address, ethers.parseEther("5"));
    await tokenOptimized.transfer(user.address, ethers.parseEther("5"));
  });
});

// PART 7 — Gas Optimization Workshop 