// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "../interfaces/ISFS.sol";

contract MockSFS is ERC721, ISFS {
    uint256 private _nextTokenId = 1;

    mapping(uint256 tokenId => address recipient) private _recipients;

    constructor() ERC721("Mock SFS", "SFS") {}

    function ownerOf(uint256 tokenId) public view override(ERC721, ISFS) returns (address) {
        return super.ownerOf(tokenId);
    }

    function register(address _recipient) external returns (uint256 tokenId) {
        tokenId = _nextTokenId++;
        _safeMint(msg.sender, tokenId);
        _recipients[tokenId] = _recipient;
    }

    function claim(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "not owner");
    }

    function unclaim(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "not owner");
    }

    function getRecipient(uint256 tokenId) external view returns (address) {
        return _recipients[tokenId];
    }
}
