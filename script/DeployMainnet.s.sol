// SPDX-License-Identifier: CC0-1.0
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";
import "../src/extensions/SFSConnector.sol";
import "../src/extensions/ValidatorStaking.sol";

contract DeployMainnet is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("MAINNET_PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);

        console.log("Deployer:", deployer);
        console.log("Chain ID:", block.chainid);
        console.log("*** MAINNET DEPLOYMENT ***");

        require(block.chainid == 34443, "Wrong chain - not Mode Mainnet");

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
        address modeSfs = vm.envOr("MODE_SFS_ADDRESS", address(0));
        if (modeSfs != address(0)) {
            console.log("Deploying SFSConnector...");
            SFSConnector sfs = new SFSConnector(address(identity), modeSfs);
            console.log("SFSConnector:", address(sfs));
        }

        address modeToken = vm.envOr("MODE_TOKEN_ADDRESS", address(0));
        if (modeToken != address(0)) {
            console.log("Deploying ValidatorStaking...");
            ValidatorStaking staking = new ValidatorStaking(
                address(validation), modeToken, 1000 * 1e18
            );
            console.log("ValidatorStaking:", address(staking));
        }

        vm.stopBroadcast();

        console.log("\n=== Mode Mainnet Deployment Complete ===");
        console.log("IdentityRegistry:     ", address(identity));
        console.log("ReputationRegistry:   ", address(reputation));
        console.log("ValidationRegistry:   ", address(validation));
    }
}

contract DeployMainnetIdentityOnly is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("MAINNET_PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);

        console.log("Deployer:", deployer);
        console.log("Chain ID:", block.chainid);
        require(block.chainid == 34443, "Wrong chain - not Mode Mainnet");

        vm.startBroadcast(deployerPrivateKey);

        IdentityRegistry identity = new IdentityRegistry();
        console.log("IdentityRegistry:", address(identity));

        vm.stopBroadcast();
    }
}
