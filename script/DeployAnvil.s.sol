// SPDX-License-Identifier: CC0-1.0
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";
import "../src/extensions/SFSConnector.sol";
import "../src/extensions/ValidatorStaking.sol";
import "../src/mocks/MockMODE.sol";
import "../src/mocks/MockSFS.sol";

contract DeployAnvil is Script {
    function run() external {
        uint256 deployerPrivateKey = 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80;
        address deployer = vm.addr(deployerPrivateKey);

        vm.startBroadcast(deployerPrivateKey);

        // 0. Mocks
        console.log("Deploying MockMODE...");
        MockMODE mode = new MockMODE();
        console.log("MockMODE:", address(mode));

        console.log("Deploying MockSFS...");
        MockSFS sfs = new MockSFS();
        console.log("MockSFS:", address(sfs));

        // 1. Core ERC-8004 Registries
        console.log("Deploying IdentityRegistry...");
        IdentityRegistry identity = new IdentityRegistry();
        console.log("IdentityRegistry:", address(identity));

        console.log("Deploying ReputationRegistry...");
        ReputationRegistry reputation = new ReputationRegistry(address(identity));
        console.log("ReputationRegistry:", address(reputation));

        console.log("Deploying ValidationRegistry...");
        ValidationRegistry validation = new ValidationRegistry(address(identity));
        console.log("ValidationRegistry:", address(validation));

        // 2. Mode Integrations
        console.log("Deploying SFSConnector...");
        SFSConnector sfsConnector = new SFSConnector(address(identity), address(sfs));
        console.log("SFSConnector:", address(sfsConnector));

        console.log("Deploying ValidatorStaking...");
        ValidatorStaking staking = new ValidatorStaking(
            address(validation), address(mode), 1000 * 1e18
        );
        console.log("ValidatorStaking:", address(staking));

        // 3. Mint MODE to deployer for testing
        mode.mint(deployer, 100_000 * 1e18);

        vm.stopBroadcast();

        console.log("\n=== Anvil Deployment Complete ===");
        console.log("MockMODE:           ", address(mode));
        console.log("MockSFS:            ", address(sfs));
        console.log("IdentityRegistry:   ", address(identity));
        console.log("ReputationRegistry: ", address(reputation));
        console.log("ValidationRegistry: ", address(validation));
        console.log("SFSConnector:       ", address(sfsConnector));
        console.log("ValidatorStaking:   ", address(staking));
    }
}
