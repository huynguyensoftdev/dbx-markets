// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "../ValidationRegistry.sol";

contract ValidatorStaking is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    ValidationRegistry public immutable validationRegistry;
    IERC20 public immutable modeToken;
    uint256 public minStake;

    mapping(address => uint256) public stakedBalance;
    uint256 public totalStaked;

    event Staked(address indexed validator, uint256 amount);
    event Unstaked(address indexed validator, uint256 amount);
    event Slashed(address indexed validator, uint256 percentage, uint256 amount);

    error BelowMinimumStake();
    error InsufficientStake();

    constructor(address _validationRegistry, address _modeToken, uint256 _minStake) {
        validationRegistry = ValidationRegistry(_validationRegistry);
        modeToken = IERC20(_modeToken);
        minStake = _minStake;
        validationRegistry.setStakingContract(address(this));
    }

    modifier onlyStaked() {
        if (stakedBalance[msg.sender] < minStake) revert InsufficientStake();
        _;
    }

    function stake(uint256 amount) external nonReentrant {
        if (amount < minStake && stakedBalance[msg.sender] + amount < minStake) {
            revert BelowMinimumStake();
        }
        stakedBalance[msg.sender] += amount;
        totalStaked += amount;
        modeToken.safeTransferFrom(msg.sender, address(this), amount);
        emit Staked(msg.sender, amount);
    }

    function unstake(uint256 amount) external nonReentrant {
        if (stakedBalance[msg.sender] - amount < minStake) {
            revert BelowMinimumStake();
        }
        stakedBalance[msg.sender] -= amount;
        totalStaked -= amount;
        modeToken.safeTransfer(msg.sender, amount);
        emit Unstaked(msg.sender, amount);
    }

    function slash(address validator, uint256 percentage) external onlyOwner {
        uint256 amount = (stakedBalance[validator] * percentage) / 100;
        stakedBalance[validator] -= amount;
        totalStaked -= amount;
        modeToken.safeTransfer(owner(), amount);
        emit Slashed(validator, percentage, amount);
    }
}
