const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken (ERC20)", function () {
  let token;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    token = await MyToken.deploy(ethers.parseUnits("1000000", 18));
    await token.waitForDeployment();
  });

  it("Should assign total supply to owner", async function () {
    const ownerBalance = await token.balanceOf(owner.address);
    const totalSupply = await token.totalSupply();
    expect(ownerBalance).to.equal(totalSupply);
  });

  it("Should transfer tokens between accounts", async function () {
    await token.transfer(addr1.address, ethers.parseUnits("100", 18));

    const balance1 = await token.balanceOf(addr1.address);
    expect(balance1).to.equal(ethers.parseUnits("100", 18));
  });

  it("Should approve and allow transferFrom", async function () {
    await token.approve(addr1.address, ethers.parseUnits("50", 18));

    await token.connect(addr1).transferFrom(
      owner.address,
      addr2.address,
      ethers.parseUnits("50", 18)
    );

    const balance2 = await token.balanceOf(addr2.address);
    expect(balance2).to.equal(ethers.parseUnits("50", 18));
  });
});

// PART 2 — Smart Contract Testing & Validation 
