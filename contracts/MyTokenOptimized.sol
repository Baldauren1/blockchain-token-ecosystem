// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyTokenOptimized is ERC20, Ownable {

    /// GAS OPT 1: immutable instead of storage
    uint256 public immutable INITIAL_SUPPLY;

    constructor(uint256 initialSupply)
        ERC20("MyToken", "MTK")
        Ownable(msg.sender)
    {
        INITIAL_SUPPLY = initialSupply;
        _mint(msg.sender, initialSupply);
    }

    /// GAS OPT 2: calldata instead of memory
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}

// PART 7 — Gas Optimization Workshop 