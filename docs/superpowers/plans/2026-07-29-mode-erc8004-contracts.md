# Phase 1: Smart Contracts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy ERC-8004 (Identity, Reputation, Validation) registries on Mode Network with Mode-specific integrations (SFS, veMODE, staking).

**Architecture:** Fork chaoschain/trustless-agents-erc-ri (Foundry, Solidity 0.8.19), deploy as-is on Mode Testnet first, then add Mode-specific extensions in subsequent tasks.

**Tech Stack:** Foundry (forge), Solidity 0.8.19, OpenZeppelin v4, ethers.js, The Graph

## Global Constraints

- Solidity `^0.8.19` (avoid PUSH0 opcode issues on OP Stack)
- OpenZeppelin v4.x (matching ChaosChain dependency)
- via-IR compilation enabled (`via_ir = true`)
- MIT / CC0-1.0 license (matching inherited code)
- All contracts deployable on Mode Testnet + Mainnet
- Emergency pause mechanism on all contracts
- CEI (Checks-Effects-Interactions) pattern on every external function
- 100% test coverage for new code, inheriting existing 74 tests

---

### Task 1: Fork & Initialize Project

**Files:**
- Create: `contracts/` (from ChaosChain fork)
- Create: `test/` (from ChaosChain fork)
- Create: `script/` (from ChaosChain fork)
- Create: `foundry.toml`
- Create: `.env.example`
- Create: `Makefile`

**Interfaces:**
- Consumes: chaoschain/trustless-agents-erc-ri (git source)
- Produces: Local Foundry project compiling + passing 74 tests

- [ ] **Step 1: Initialize Foundry project and fork ChaosChain**

```bash
cd /Users/jayden/Documents/mode
forge init --force
git remote add chaoschain https://github.com/chaoschain/trustless-agents-erc-ri
git fetch chaoschain
git merge chaoschain/main --allow-unrelated-histories
```

- [ ] **Step 2: Verify foundry.toml has Mode testnet config**

```bash
cat foundry.toml
# Must include:
# [rpc_endpoints]
# mode_testnet = "${MODE_TESTNET_RPC_URL}"
# [etherscan]
# mode_testnet = { key = "not_required", url = "https://sepolia.explorer.mode.network/api?" }
```

If missing, add:

```toml
[rpc_endpoints]
mode_testnet = "${MODE_TESTNET_RPC_URL}"
mode_mainnet = "${MODE_MAINNET_RPC_URL}"

[etherscan]
mode_testnet = { key = "not_required", url = "https://sepolia.explorer.mode.network/api?" }
mode_mainnet = { key = "${MODE_EXPLORER_API_KEY}", url = "https://explorer.mode.network/api?" }
```

- [ ] **Step 3: Install dependencies**

```bash
forge install OpenZeppelin/openzeppelin-contracts@v4.9.3 --no-commit
forge install foundry-rs/forge-std --no-commit
```

- [ ] **Step 4: Run existing test suite to verify fork**

```bash
forge test -vvv
# Expected: 74/74 tests passing
```

- [ ] **Step 5: Create .env.example**

```bash
cat > .env.example << 'EOF'
# Mode Network RPC
MODE_TESTNET_RPC_URL=https://sepolia.mode.network
MODE_MAINNET_RPC_URL=https://mainnet.mode.network

# Deployer Private Key (testnet only!)
TESTNET_PRIVATE_KEY=0x...

# Etherscan API for Mode
MODE_EXPLORER_API_KEY=your_api_key_here

# Optional: Mainnet forking
MAINNET_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/your_key
EOF
```

- [ ] **Step 6: Create Makefile for common commands**

```makefile
cat > Makefile << 'EOF'
.PHONY: test build deploy-testnet deploy-mainnet verify

test:
	forge test -vvv

test-gas:
	forge test --gas-report

build:
	forge build

deploy-testnet:
	forge script script/Deploy.s.sol --rpc-url mode_testnet --broadcast --verify

deploy-mainnet:
	forge script script/Deploy.s.sol --rpc-url mode_mainnet --broadcast --verify --with-gas-price 100000000

verify-testnet:
	forge script script/Deploy.s.sol --rpc-url mode_testnet --verify --resume

slither:
	slither . --detect reentrancy-eth,reentrancy-no-eth,unprotected-upgrade

echidna:
	echidna-test . --contract CryticTester --config echidna.yaml
EOF
```

- [ ] **Step 7: Copy .env.example to .env and configure**

```bash
cp .env.example .env
# Edit .env with your testnet private key and RPC URLs
```

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: fork chaoschain ERC-8004 implementation as base"
```

---

### Task 2: Deploy Core Contracts on Mode Testnet

**Files:**
- Modify: `script/Deploy.s.sol` (update if needed for Mode)
- Create: `deployments/mode-testnet.json`

**Interfaces:**
- Consumes: IdentityRegistry, ReputationRegistry, ValidationRegistry from Task 1
- Produces: Deployed contract addresses on Mode Sepolia

- [ ] **Step 1: Review Deploy.s.sol for Mode compatibility**

```bash
cat script/Deploy.s.sol
# Verify it deploys all 3 registries
# Check constructor args match ChaosChain spec
```

If no deploy script exists, create one:

```solidity
// script/Deploy.s.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("TESTNET_PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        // Deploy IdentityRegistry
        IdentityRegistry identity = new IdentityRegistry();
        console.log("IdentityRegistry deployed at:", address(identity));

        // Deploy ReputationRegistry with IdentityRegistry address
        ReputationRegistry reputation = new ReputationRegistry(address(identity));
        console.log("ReputationRegistry deployed at:", address(reputation));

        // Deploy ValidationRegistry with IdentityRegistry address
        ValidationRegistry validation = new ValidationRegistry(address(identity));
        console.log("ValidationRegistry deployed at:", address(validation));

        vm.stopBroadcast();
    }
}
```

- [ ] **Step 2: Deploy to Mode Testnet**

```bash
source .env
forge script script/Deploy.s.sol --rpc-url $MODE_TESTNET_RPC_URL \
  --private-key $TESTNET_PRIVATE_KEY --broadcast --verify -vvvv
```

- [ ] **Step 3: Save deployment addresses**

```bash
mkdir -p deployments
cat > deployments/mode-testnet.json << 'EOF'
{
  "network": "mode-testnet",
  "chainId": 919,
  "identityRegistry": "0x...",
  "reputationRegistry": "0x...",
  "validationRegistry": "0x...",
  "deployer": "0x...",
  "timestamp": "<date>",
  "txHash": "0x..."
}
EOF
```

- [ ] **Step 4: Verify contracts on Mode Sepolia Explorer**

```bash
forge verify-contract <IDENTITY_ADDRESS> src/IdentityRegistry.sol:IdentityRegistry \
  --chain-id 919 --verifier-url https://sepolia.explorer.mode.network/api?

forge verify-contract <REPUTATION_ADDRESS> src/ReputationRegistry.sol:ReputationRegistry \
  --chain-id 919 --verifier-url https://sepolia.explorer.mode.network/api? \
  --constructor-args $(cast abi-encode "constructor(address)" <IDENTITY_ADDRESS>)

forge verify-contract <VALIDATION_ADDRESS> src/ValidationRegistry.sol:ValidationRegistry \
  --chain-id 919 --verifier-url https://sepolia.explorer.mode.network/api? \
  --constructor-args $(cast abi-encode "constructor(address)" <IDENTITY_ADDRESS>)
```

- [ ] **Step 5: Test deployed contracts interactively**

```bash
# Register a test agent
cast send <IDENTITY_ADDRESS> 'register(string)' 'ipfs://test-agent.json' \
  --rpc-url $MODE_TESTNET_RPC_URL --private-key $TESTNET_PRIVATE_KEY

# Check agent was minted (agentId = 1)
cast call <IDENTITY_ADDRESS> 'ownerOf(uint256)' 1 \
  --rpc-url $MODE_TESTNET_RPC_URL

# Expected: returns your deployer address
```

- [ ] **Step 6: Commit**

```bash
git add script/Deploy.s.sol deployments/mode-testnet.json
git commit -m "feat: deploy ERC-8004 core contracts on Mode Testnet"
```

---

### Task 3: Mode Integration Layer — SFS Registry Hook

**Files:**
- Create: `src/extensions/SFSConnector.sol`
- Create: `test/extensions/SFSConnector.t.sol`
- Create: `src/interfaces/ISFS.sol`

**Interfaces:**
- Consumes: `IdentityRegistry` (agentId, ownerOf)
- Produces: `SFSConnector` — links agent NFTs to Mode Sequencer Fee Sharing

- [ ] **Step 1: Create SFS interface**

```solidity
// src/interfaces/ISFS.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface ISFS {
    function register(address _recipient) external returns (uint256 tokenId);
    function claim(uint256 tokenId) external;
    function unclaim(uint256 tokenId) external;
    function ownerOf(uint256 tokenId) external view returns (address);
}
```

- [ ] **Step 2: Write failing test for SFSConnector**

```solidity
// test/extensions/SFSConnector.t.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
import "../../src/IdentityRegistry.sol";
import "../../src/extensions/SFSConnector.sol";
import "../../src/interfaces/ISFS.sol";

contract MockSFS is ISFS {
    uint256 private _nextTokenId = 1;
    mapping(uint256 => address) private _owners;

    function register(address _recipient) external returns (uint256) {
        uint256 id = _nextTokenId++;
        _owners[id] = _recipient;
        return id;
    }

    function claim(uint256 tokenId) external {}
    function unclaim(uint256 tokenId) external {}
    function ownerOf(uint256 tokenId) external view returns (address) {
        return _owners[tokenId];
    }
}

contract SFSConnectorTest is Test {
    IdentityRegistry identity;
    MockSFS sfs;
    SFSConnector connector;

    function setUp() public {
        identity = new IdentityRegistry();
        sfs = new MockSFS();
        connector = new SFSConnector(address(identity), address(sfs));
    }

    function test_RegisterAgentWithSFS() public {
        // Register agent NFT
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");

        // Register SFS for the agent
        vm.prank(address(1));
        uint256 sfsTokenId = connector.registerSFS(agentId, address(1));

        assertTrue(sfsTokenId > 0, "SFS token should be minted");
    }

    function test_RevertWhen_NotAgentOwner() public {
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");

        vm.prank(address(2)); // Different address
        vm.expectRevert("Not agent owner");
        connector.registerSFS(agentId, address(2));
    }

    function test_GetSFSMapping() public {
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");

        vm.prank(address(1));
        uint256 sfsTokenId = connector.registerSFS(agentId, address(1));

        assertEq(connector.getSFSTokenId(agentId), sfsTokenId);
    }
}
```

- [ ] **Step 3: Run test to verify it fails**

```bash
forge test --match-contract SFSConnectorTest -vvv
# Expected: FAIL (contracts don't exist yet)
```

- [ ] **Step 4: Write minimal SFSConnector implementation**

```solidity
// src/extensions/SFSConnector.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "../interfaces/ISFS.sol";
import "../IdentityRegistry.sol";

contract SFSConnector {
    IdentityRegistry public immutable identityRegistry;
    ISFS public immutable sfs;

    mapping(uint256 agentId => uint256 sfsTokenId) private _agentToSFS;
    mapping(uint256 sfsTokenId => uint256 agentId) private _sfsToAgent;

    event AgentSFSRegistered(uint256 indexed agentId, uint256 indexed sfsTokenId, address recipient);

    error NotAgentOwner();
    error AlreadyRegistered();

    constructor(address _identityRegistry, address _sfs) {
        identityRegistry = IdentityRegistry(_identityRegistry);
        sfs = ISFS(_sfs);
    }

    function registerSFS(uint256 agentId, address recipient) external returns (uint256) {
        if (identityRegistry.ownerOf(agentId) != msg.sender) revert NotAgentOwner();
        if (_agentToSFS[agentId] != 0) revert AlreadyRegistered();

        uint256 sfsTokenId = sfs.register(recipient);
        _agentToSFS[agentId] = sfsTokenId;
        _sfsToAgent[sfsTokenId] = agentId;

        emit AgentSFSRegistered(agentId, sfsTokenId, recipient);
        return sfsTokenId;
    }

    function getSFSTokenId(uint256 agentId) external view returns (uint256) {
        return _agentToSFS[agentId];
    }

    function getAgentId(uint256 sfsTokenId) external view returns (uint256) {
        return _sfsToAgent[sfsTokenId];
    }
}
```

- [ ] **Step 5: Run tests to verify they pass**

```bash
forge test --match-contract SFSConnectorTest -vvv
# Expected: 3/3 tests passing
```

- [ ] **Step 6: Run full test suite**

```bash
forge test -vvv
# Expected: 77/77 tests passing (74 original + 3 new)
```

- [ ] **Step 7: Commit**

```bash
git add src/extensions/ src/interfaces/ISFS.sol test/extensions/
git commit -m "feat: add SFS connector for Mode Sequencer Fee Sharing"
```

---

### Task 4: Mode Integration Layer — MODE Validator Staking

**Files:**
- Create: `src/extensions/ValidatorStaking.sol`
- Create: `test/extensions/ValidatorStaking.t.sol`
- Modify: `src/ValidationRegistry.sol` (add staking check)

**Interfaces:**
- Consumes: `ValidationRegistry`, ERC-20 MODE token interface
- Produces: `ValidatorStaking` with stake/unstake/slash

- [ ] **Step 1: Write failing test for validator staking**

```solidity
// test/extensions/ValidatorStaking.t.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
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
        vm.expectRevert("Below minimum stake");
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
forge test --match-contract ValidatorStakingTest -vvv
# Expected: FAIL (contracts don't exist yet)
```

- [ ] **Step 3: Write ValidatorStaking implementation**

```solidity
// src/extensions/ValidatorStaking.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "../ValidationRegistry.sol";

contract ValidatorStaking is Ownable, ReentrancyGuard {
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
    }

    modifier onlyStaked() {
        if (stakedBalance[msg.sender] < minStake) revert InsufficientStake();
        _;
    }

    function stake(uint256 amount) external nonReentrant {
        if (amount < minStake && stakedBalance[msg.sender] + amount < minStake) {
            revert BelowMinimumStake();
        }
        modeToken.transferFrom(msg.sender, address(this), amount);
        stakedBalance[msg.sender] += amount;
        totalStaked += amount;
        emit Staked(msg.sender, amount);
    }

    function unstake(uint256 amount) external nonReentrant {
        if (stakedBalance[msg.sender] - amount < minStake) {
            revert BelowMinimumStake();
        }
        stakedBalance[msg.sender] -= amount;
        totalStaked -= amount;
        modeToken.transfer(msg.sender, amount);
        emit Unstaked(msg.sender, amount);
    }

    function slash(address validator, uint256 percentage) external onlyOwner {
        uint256 amount = (stakedBalance[validator] * percentage) / 100;
        stakedBalance[validator] -= amount;
        totalStaked -= amount;
        modeToken.transfer(owner(), amount);
        emit Slashed(validator, percentage, amount);
    }
}
```

- [ ] **Step 4: Modify ValidationRegistry to check staking**

```solidity
// Add to the validationRequest function in ValidationRegistry.sol
// Add import for IERC20 or a simple interface

// At the top of validationRequest, add:
// require(
//     ValidatorStaking(stakingContract).stakedBalance(validatorAddress) >= ValidatorStaking(stakingContract).minStake(),
//     "Validator not staked"
// );
```

- [ ] **Step 5: Run tests to verify they pass**

```bash
forge test --match-contract ValidatorStakingTest -vvv
# Expected: 5/5 tests passing
```

- [ ] **Step 6: Run full test suite**

```bash
forge test -vvv
```

- [ ] **Step 7: Commit**

```bash
git add src/extensions/ValidatorStaking.sol test/extensions/ValidatorStaking.t.sol
git commit -m "feat: add MODE validator staking with slash mechanism"
```

---

### Task 5: Deploy Mode-Enhanced Contracts on Testnet

**Files:**
- Modify: `script/Deploy.s.sol` (add SFSConnector + ValidatorStaking)
- Modify: `deployments/mode-testnet.json`

**Interfaces:**
- Consumes: All contracts from Tasks 2-4
- Produces: Full deployment on Mode Testnet

- [ ] **Step 1: Update deploy script with all contracts**

```solidity
// script/DeployFull.s.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";
import "../src/extensions/SFSConnector.sol";
import "../src/extensions/ValidatorStaking.sol";

contract DeployFullScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("TESTNET_PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        vm.startBroadcast(deployerPrivateKey);

        // 1. Core ERC-8004
        IdentityRegistry identity = new IdentityRegistry();
        console.log("IdentityRegistry:", address(identity));

        ReputationRegistry reputation = new ReputationRegistry(address(identity));
        console.log("ReputationRegistry:", address(reputation));

        ValidationRegistry validation = new ValidationRegistry(address(identity));
        console.log("ValidationRegistry:", address(validation));

        // 2. Mode Integration Layer
        address sfsAddress = vm.envOr("MODE_SFS_ADDRESS", address(0));
        if (sfsAddress != address(0)) {
            SFSConnector sfs = new SFSConnector(address(identity), sfsAddress);
            console.log("SFSConnector:", address(sfs));
        }

        address modeToken = vm.envOr("MODE_TOKEN_ADDRESS", address(0));
        if (modeToken != address(0)) {
            ValidatorStaking staking = new ValidatorStaking(
                address(validation), modeToken, 1000 * 1e18
            );
            console.log("ValidatorStaking:", address(staking));
        }

        vm.stopBroadcast();
    }
}
```

- [ ] **Step 2: Deploy all contracts to testnet**

```bash
source .env
forge script script/DeployFull.s.sol --rpc-url $MODE_TESTNET_RPC_URL \
  --private-key $TESTNET_PRIVATE_KEY --broadcast --verify -vvvv
```

- [ ] **Step 3: Update deployment records**

```bash
cat > deployments/mode-testnet-full.json << 'EOF'
{
  "network": "mode-testnet",
  "chainId": 919,
  "contracts": {
    "identityRegistry": "0x...",
    "reputationRegistry": "0x...",
    "validationRegistry": "0x...",
    "sfsConnector": "0x...",
    "validatorStaking": "0x..."
  },
  "timestamp": "<date>"
}
EOF
```

- [ ] **Step 4: Integration smoke test**

```bash
# 1. Register agent
cast send <IDENTITY> 'register(string)' 'ipfs://agent-1.json' \
  --rpc-url $MODE_TESTNET_RPC_URL --private-key $TESTNET_PRIVATE_KEY

# 2. Give reputation
cast send <REPUTATION> 'giveFeedback(uint256,int128,uint8,string,string,string,string,bytes32)' \
  1 85 2 "trading" "accuracy" "" "" 0x0 \
  --rpc-url $MODE_TESTNET_RPC_URL --private-key $TESTNET_PRIVATE_KEY

# 3. Check reputation summary
cast call <REPUTATION> 'getSummary(uint256,address[],string,string)' \
  1 "[]" "" "" --rpc-url $MODE_TESTNET_RPC_URL
```

- [ ] **Step 5: Commit**

```bash
git add script/DeployFull.s.sol deployments/
git commit -m "feat: deploy full Mode-enhanced contracts on testnet"
```

---

### Task 6: Security Hardening + Slither Analysis

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `slither.config.json`
- Create: `echidna.yaml`

**Interfaces:**
- Consumes: All contract source files
- Produces: CI pipeline with static analysis + fuzzing

- [ ] **Step 1: Create CI workflow**

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  forge-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: recursive

      - name: Install Foundry
        uses: foundry-rs/foundry-toolchain@v1
        with:
          version: nightly

      - name: Install dependencies
        run: forge install

      - name: Run tests
        run: forge test -vvv

      - name: Run gas report
        run: forge test --gas-report

  slither:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: recursive

      - name: Install Slither
        run: pip install slither-analyzer

      - name: Run Slither
        run: slither . --detect reentrancy-eth,reentrancy-no-eth,unprotected-upgrade,unused-return,naming-convention
```

- [ ] **Step 2: Create Slither config**

```json
{
  "detectors_to_exclude": [],
  "exclude_informational": true,
  "exclude_low": false,
  "exclude_medium": false,
  "exclude_high": false,
  "filter_paths": "(mocks/|test/|lib/)"
}
```

- [ ] **Step 3: Create Echidna fuzzing config**

```yaml
# echidna.yaml
testLimit: 100000
sequenceLength: 100
coverage: true
corpusDir: "echidna-corpus"
allContracts: true
sender: ["0x1000", "0x2000", "0x3000"]
```

- [ ] **Step 4: Run Slither analysis**

```bash
slither . --detect reentrancy-eth,reentrancy-no-eth,unprotected-upgrade
# Fix any findings
```

- [ ] **Step 5: Run Echidna fuzzing**

```bash
echidna-test . --contract CryticTester --config echidna.yaml
# Fix any failures
```

- [ ] **Step 6: Run final full test suite**

```bash
forge test -vvv --gas-report
```

- [ ] **Step 7: Commit**

```bash
git add .github/ slither.config.json echidna.yaml
git commit -m "ci: add security analysis pipeline with Slither and Echidna"
```

---

### Task 7: Deploy to Mode Mainnet

**Files:**
- Create: `deployments/mode-mainnet.json`
- Modify: `script/DeployMainnet.s.sol` (with timelock + multisig)

**Interfaces:**
- Consumes: All audited contracts
- Produces: Production deployment on Mode Mainnet

- [ ] **Step 1: Prepare Mainnet deploy script with safety checks**

```solidity
// script/DeployMainnet.s.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/IdentityRegistry.sol";
import "../src/ReputationRegistry.sol";
import "../src/ValidationRegistry.sol";
import "../src/extensions/SFSConnector.sol";
import "../src/extensions/ValidatorStaking.sol";

contract DeployMainnetScript is Script {
    // Safety: require confirmation
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("MAINNET_PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);

        console.log("Deployer:", deployer);
        console.log("Chain ID:", block.chainid);
        console.log("*** MAINNET DEPLOYMENT ***");

        // Safety check: must confirm chain
        require(block.chainid == 34443, "Wrong chain - not Mode Mainnet");

        vm.startBroadcast(deployerPrivateKey);
        // ... (same as testnet)
        vm.stopBroadcast();
    }
}
```

- [ ] **Step 2: Deploy to Mode Mainnet**

```bash
source .env
forge script script/DeployMainnet.s.sol --rpc-url $MODE_MAINNET_RPC_URL \
  --private-key $MAINNET_PRIVATE_KEY --broadcast --verify \
  --with-gas-price 100000000 -vvvv
```

- [ ] **Step 3: Save mainnet deployment**

- [ ] **Step 4: Post-deployment verification**

```bash
# Verify on Mode Explorer
cast call <IDENTITY> 'totalSupply()' --rpc-url $MODE_MAINNET_RPC_URL
# Expected: 0 (no agents yet)

# Transfer ownership if using multisig
cast send <IDENTITY> 'transferOwnership(address)' <MULTISIG_ADDRESS>
```

- [ ] **Step 5: Create README with deployed addresses**

- [ ] **Step 6: Commit**

```bash
git add deployments/mode-mainnet.json script/DeployMainnet.s.sol
git commit -m "feat: deploy to Mode Mainnet with multisig ownership"
```

---

### Implementation Order

```
Task 1: Fork & Initialize     ──┐
Task 2: Deploy Core (testnet) ──┤ (can run sequentially)
Task 3: SFS Connector          ──┤
Task 4: Validator Staking      ──┤
Task 5: Full Deploy (testnet)  ──┤
Task 6: Security Hardening     ──┤
Task 7: Mainnet Deploy         ──┘
```
