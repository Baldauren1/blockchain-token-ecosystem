const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Reentrancy Protection", function () {
  let fixed, attack, owner, attacker;

  beforeEach(async function () {
    [owner, attacker] = await ethers.getSigners();

    const Fixed = await ethers.getContractFactory("Fixed");
    fixed = await Fixed.deploy();
    await fixed.waitForDeployment();

    const Attack = await ethers.getContractFactory("Attack");
    attack = await Attack.connect(attacker).deploy(fixed.target);
    await attack.waitForDeployment();

    await fixed.connect(owner).deposit({ value: ethers.parseEther("5") });
  });

  it("Attack should fail", async function () {
    await expect(
      attack.connect(attacker).attack({ value: ethers.parseEther("1") })
    ).to.be.reverted;
  });
});

// PART 4 — Security Exercise 