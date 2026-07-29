// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface ISFS {
    function register(address _recipient) external returns (uint256 tokenId);
    function claim(uint256 tokenId) external;
    function unclaim(uint256 tokenId) external;
    function ownerOf(uint256 tokenId) external view returns (address);
}
