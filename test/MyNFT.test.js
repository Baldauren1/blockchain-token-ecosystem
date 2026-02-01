const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyNFT (ERC721)", function () {
  let nft;
  let owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();

    const MyNFT = await ethers.getContractFactory("MyNFT");
    nft = await MyNFT.deploy();
    await nft.waitForDeployment();
  });

  it("Should mint NFT and assign ownership", async function () {
    await nft.mintNFT(owner.address, "https://example.com/nft1.json");

    const ownerOfToken = await nft.ownerOf(0);
    expect(ownerOfToken).to.equal(owner.address);
  });

  it("Should return correct tokenURI", async function () {
    await nft.mintNFT(owner.address, "https://example.com/nft2.json");

    const uri = await nft.tokenURI(0);
    expect(uri).to.equal("https://example.com/nft2.json");
  });

  it("Should transfer NFT", async function () {
    await nft.mintNFT(owner.address, "https://example.com/nft3.json");

    await nft.transferFrom(owner.address, addr1.address, 0);

    const newOwner = await nft.ownerOf(0);
    expect(newOwner).to.equal(addr1.address);
  });
});

// PART 2 — Smart Contract Testing & Validation 
