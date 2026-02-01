const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Reentrancy Attack", function () {
  let vulnerable, attack, owner, attacker;

  beforeEach(async function () {
    [owner, attacker] = await ethers.getSigners();

    const Vulnerable = await ethers.getContractFactory("Vulnerable");
    vulnerable = await Vulnerable.deploy();
    await vulnerable.waitForDeployment();

    const Attack = await ethers.getContractFactory("Attack");
    attack = await Attack.connect(attacker).deploy(vulnerable.target);
    await attack.waitForDeployment();

    // Owner deposits 5 ETH into vulnerable contract
    await vulnerable.connect(owner).deposit({ value: ethers.parseEther("5") });
  });

  it("Should drain the vulnerable contract", async function () {
    const vulnerableBalanceBefore = await ethers.provider.getBalance(vulnerable.target);

    await attack.connect(attacker).attack({ value: ethers.parseEther("1") });

    const vulnerableBalanceAfter = await ethers.provider.getBalance(vulnerable.target);

    console.log("Balance before:", ethers.formatEther(vulnerableBalanceBefore));
    console.log("Balance after:", ethers.formatEther(vulnerableBalanceAfter));

    expect(vulnerableBalanceAfter).to.equal(0);
  });
});

// PART 4 — Security Exercise 