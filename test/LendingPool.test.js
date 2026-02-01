const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LendingPool", function () {
  let token, pool, owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    // Deploy MyToken with initial supply 
    const MyToken = await ethers.getContractFactory("MyToken");
    token = await MyToken.deploy(ethers.parseEther("1000000"));
    await token.waitForDeployment();

    // Deploy LendingPool with token address 
    const LendingPool = await ethers.getContractFactory("LendingPool");
    pool = await LendingPool.deploy(await token.getAddress());
    await pool.waitForDeployment();

    // Give tokens to user
    await token.transfer(user.address, ethers.parseEther("1000"));
  });

  it("Should deposit tokens", async function () {
    await token.connect(user).approve(await pool.getAddress(), ethers.parseEther("100"));

    await pool.connect(user).deposit(ethers.parseEther("100"));

    const balance = await pool.deposits(user.address);
    expect(balance).to.equal(ethers.parseEther("100"));
  });

  it("Should withdraw tokens", async function () {
    await token.connect(user).approve(await pool.getAddress(), ethers.parseEther("100"));
    await pool.connect(user).deposit(ethers.parseEther("100"));

    await pool.connect(user).withdraw(ethers.parseEther("50"));

    const balance = await pool.deposits(user.address);
    expect(balance).to.equal(ethers.parseEther("50"));
  });
});

//PART 5 — Mini DeFi Simulation 