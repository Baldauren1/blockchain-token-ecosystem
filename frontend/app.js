let provider;
let signer;
let tokenContract;
let nftContract;

const ERC20_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const ERC721_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address,uint256) returns (bool)"
];

const ERC721_ABI = [
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function tokenURI(uint256 tokenId) view returns (string)",
  "function tokenCounter() view returns (uint256)"
];

async function connectWallet() {
  if (!window.ethereum) {
    alert("Install MetaMask!");
    return;
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);

  signer = await provider.getSigner();

  const address = await signer.getAddress();
  document.getElementById("wallet").innerText = "Connected: " + address;

  tokenContract = new ethers.Contract(ERC20_ADDRESS, ERC20_ABI, signer);
  nftContract = new ethers.Contract(ERC721_ADDRESS, ERC721_ABI, signer);

  loadTokenInfo();
}

async function loadTokenInfo() {
  const name = await tokenContract.name();
  const symbol = await tokenContract.symbol();
  const balance = await tokenContract.balanceOf(await signer.getAddress());

  document.getElementById("tokenName").innerText = name;
  document.getElementById("tokenSymbol").innerText = symbol;
  document.getElementById("tokenBalance").innerText = ethers.formatUnits(balance, 18);
}

async function transferToken() {
  const to = document.getElementById("toAddress").value;
  const amount = document.getElementById("amount").value;

  const tx = await tokenContract.transfer(to, ethers.parseUnits(amount, 18));
  document.getElementById("txHash").innerText = "Tx hash: " + tx.hash;

  await tx.wait();
  loadTokenInfo();
}

async function loadNFTs() {
  const list = document.getElementById("nftList");
  list.innerHTML = "";

  const total = await nftContract.tokenCounter();
  const myAddress = await signer.getAddress();

  for (let i = 0; i < total; i++) {
    try {
      const owner = await nftContract.ownerOf(i);
      if (owner.toLowerCase() === myAddress.toLowerCase()) {
        const uri = await nftContract.tokenURI(i);
        const li = document.createElement("li");
        li.innerText = `Token #${i} | URI: ${uri}`;
        list.appendChild(li);
      }
    } catch (e) {}
  }
}

// PART 3 — dApp Frontend Development 
