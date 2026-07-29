// SPDX-License-Identifier: CC0-1.0
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";

contract SeedAgents is Script {
    function run() external {
        uint256 deployerPrivateKey = 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80;
        address deployer = vm.addr(deployerPrivateKey);

        address identityAddr = vm.envAddress("IDENTITY_REGISTRY");
        IdentityRegistry identity = IdentityRegistry(identityAddr);

        vm.startBroadcast(deployerPrivateKey);

        string[4] memory uris = [
            "ipfs://agent-trader.json",
            "ipfs://agent-analyst.json",
            "ipfs://agent-oracle.json",
            "ipfs://agent-executor.json"
        ];

        for (uint256 i = 0; i < uris.length; i++) {
            uint256 id = identity.register(uris[i]);
            console.log("Registered agent %d: %s -> ID %d", i + 1, uris[i], id);
        }

        vm.stopBroadcast();

        console.log("Total agents:", identity.totalAgents());
    }
}
