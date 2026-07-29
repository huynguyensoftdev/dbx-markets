// SPDX-License-Identifier: CC0-1.0
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";
import "../src/extensions/SFSConnector.sol";
import "../src/extensions/ValidatorStaking.sol";

contract DeployFull is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("TESTNET_PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);

        vm.startBroadcast(deployerPrivateKey);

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

        // 2. Mode Integration Layer
        address sfsAddress = vm.envOr("MODE_SFS_ADDRESS", address(0));
        if (sfsAddress != address(0)) {
            console.log("Deploying SFSConnector...");
            SFSConnector sfs = new SFSConnector(address(identity), sfsAddress);
            console.log("SFSConnector:", address(sfs));
        } else {
            console.log("Skipping SFSConnector (MODE_SFS_ADDRESS not set)");
        }

        address modeToken = vm.envOr("MODE_TOKEN_ADDRESS", address(0));
        if (modeToken != address(0)) {
            console.log("Deploying ValidatorStaking...");
            ValidatorStaking staking = new ValidatorStaking(
                address(validation), modeToken, 1000 * 1e18
            );
            console.log("ValidatorStaking:", address(staking));
        } else {
            console.log("Skipping ValidatorStaking (MODE_TOKEN_ADDRESS not set)");
        }

        vm.stopBroadcast();

        console.log("\n=== Full Deployment Complete ===");
        console.log("Chain ID:", block.chainid);
        console.log("Deployer:", deployer);
        console.log("IdentityRegistry:     ", address(identity));
        console.log("ReputationRegistry:   ", address(reputation));
        console.log("ValidationRegistry:   ", address(validation));
    }
}
