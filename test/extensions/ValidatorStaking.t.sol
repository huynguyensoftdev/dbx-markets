// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "../../src/IdentityRegistry.sol";
import "../../src/ValidationRegistry.sol";
import "../../src/extensions/ValidatorStaking.sol";

contract MockMODE is ERC20 {
    constructor() ERC20("MODE", "MODE") {
        _mint(msg.sender, 1000000 * 1e18);
    }
}

contract ValidatorStakingTest is Test {
    IdentityRegistry identity;
    ValidationRegistry validation;
    ValidatorStaking staking;
    MockMODE mode;

    address validator = address(1);
    address user = address(2);

    function setUp() public {
        mode = new MockMODE();
        identity = new IdentityRegistry();
        validation = new ValidationRegistry(address(identity));
        staking = new ValidatorStaking(address(validation), address(mode), 1000 * 1e18);

        // Fund validator
        mode.transfer(validator, 10000 * 1e18);
    }

    function test_StakeMODE() public {
        vm.prank(validator);
        mode.approve(address(staking), 2000 * 1e18);
        vm.prank(validator);
        staking.stake(2000 * 1e18);

        assertEq(staking.stakedBalance(validator), 2000 * 1e18);
    }

    function test_RevertWhen_StakeBelowMin() public {
        vm.prank(validator);
        mode.approve(address(staking), 500 * 1e18);
        vm.prank(validator);
        vm.expectRevert(ValidatorStaking.BelowMinimumStake.selector);
        staking.stake(500 * 1e18);
    }

    function test_UnstakeMODE() public {
        vm.prank(validator);
        mode.approve(address(staking), 2000 * 1e18);
        vm.prank(validator);
        staking.stake(2000 * 1e18);

        vm.prank(validator);
        staking.unstake(1000 * 1e18);

        assertEq(staking.stakedBalance(validator), 1000 * 1e18);
    }

    function test_SlashValidator() public {
        vm.startPrank(validator);
        mode.approve(address(staking), 2000 * 1e18);
        staking.stake(2000 * 1e18);
        vm.stopPrank();

        vm.prank(staking.owner());
        staking.slash(validator, 50); // slash 50%

        assertEq(staking.stakedBalance(validator), 1000 * 1e18);
    }

    function test_OnlyStakedCanValidate() public {
        // Register agent
        vm.prank(user);
        uint256 agentId = identity.register("ipfs://agent.json");

        // Try validation request without staking
        vm.prank(validator);
        vm.expectRevert("Validator not staked");
        validation.validationRequest(validator, agentId, "ipfs://request.json", keccak256("test"));
    }
}
