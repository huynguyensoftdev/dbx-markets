# Mode AI Agent Hub — Design Specification

**Date:** 2026-07-29
**Network:** Mode Network (OP Stack L2)
**Standard:** ERC-8004 (Trustless Agents)
**Status:** Draft v1

---

## 1. Executive Summary

**Product:** An ERC-8004 compliant AI Agent Marketplace, Registry, and Verification Platform on Mode Network.

**Core Thesis:** Mode Network is positioning itself as the "Agentic DeFi hub" of the Superchain, yet has no infrastructure for agent discovery, identity, reputation, or verification. ERC-8004 (Trustless Agents) is the Ethereum standard that solves this — and nobody has deployed it on Mode yet. We will be the first.

**Why This Doesn't Compete With Existing Projects:**
- Mode's AI Trading Agents are closed, first-party agents on Mode Trade
- Existing ecosystem protocols (Velodrome, Kim, LayerBank, Sturdy) are DEX/lending, not agent infrastructure
- No project on Mode today offers agent identity, reputation, or verification

**Strategic Fit:**
- Aligns with Mode's roadmap: ERC-8004 verifiable agents, AI-to-AI economy, $10M AiFi accelerator
- Complements existing projects by making their agents discoverable/verifiable
- Could qualify for Mode Foundation grants + OP incentives

---

## 2. Open Source Inheritance Strategy

We inherit from **chaoschain/trustless-agents-erc-ri** (MIT/CC0-1.0 license):

| Component | Source | Modification |
|-----------|--------|-------------|
| IdentityRegistry.sol | ChaosChain | Thêm Mode-specific metadata, SFS hooks |
| ReputationRegistry.sol | ChaosChain | Thêm Mode Points integration |
| ValidationRegistry.sol | ChaosChain | Thêm verifier staking với MODE token |
| Foundry test suite | ChaosChain | Giữ nguyên + thêm integration tests |
| foundry.toml | ChaosChain | Đã có mode_testnet — chỉ cần thêm mainnet |

**Why ChaosChain over erc-8004 official:**
- Foundry (vs Hardhat) — đơn giản hơn, Solidity-native tests
- Solidity 0.8.19 — không có PUSH0 issue trên OP Stack
- Đã config mode_testnet sẵn trong foundry.toml
- 74 tests + fuzzing, 8.5/10 security assessment
- Non-upgradeable (immutable) — không có proxy risks

**What we build from scratch:**
- Frontend dapp (Next.js + wagmi + RainbowKit)
- Mode Integration Layer contracts
- The Graph subgraph for indexing
- Agent search/discovery API

---

## 3. System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        USERS / DEVELOPERS                        │
└──────────┬──────────────────────────────┬───────────────────────┘
           │                              │
    ┌──────▼──────┐              ┌───────▼────────┐
    │   DApp      │              │  AI Agent CLI  │
    │  (Browser)  │              │  / SDK         │
    └──────┬──────┘              └───────┬────────┘
           │                             │
    ┌──────▼─────────────────────────────▼────────────────────────┐
    │                    API LAYER                                 │
    │  Agent Search  |  GraphQL  |  IPFS Gateway  |  WebSocket    │
    └──────┬─────────────────────────────┬────────────────────────┘
           │                             │
    ┌──────▼─────────────────────────────▼────────────────────────┐
    │              INDEXER / SUBGRAPH (The Graph)                  │
    │  Identity Events  |  Reputation Events  |  Validation Events│
    └──────┬─────────────────────────────┬────────────────────────┘
           │                             │
    ┌──────▼─────────────────────────────▼────────────────────────┐
    │              SMART CONTRACTS (Mode L2)                       │
    │                                                              │
    │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
    │  │  Identity       │  │  Reputation     │  │  Validation  │ │
    │  │  Registry       │  │  Registry       │  │  Registry    │ │
    │  │  (ERC-721)      │  │  (int128 value) │  │  (0-100)     │ │
    │  └────────┬────────┘  └────────┬────────┘  └──────┬───────┘ │
    │           │                    │                   │          │
    │  ┌────────▼────────────────────▼───────────────────▼───────┐ │
    │  │              Mode Integration Layer                      │ │
    │  │  ┌──────────┐  ┌───────────┐  ┌──────────────────────┐  │ │
    │  │  │ veMODE   │  │ SFS       │  │ Mode AI Agent        │  │ │
    │  │  │ Connector│  │ Registry  │  │ Bridge               │  │ │
    │  │  └──────────┘  └───────────┘  └──────────────────────┘  │ │
    │  └─────────────────────────────────────────────────────────┘ │
    └──────────────────────────────────────────────────────────────┘
```

---

## 4. Smart Contracts Design

### 4.1 IdentityRegistry (kế thừa + mở rộng)

**Kế thừa từ ChaosChain:**
```solidity
contract IdentityRegistry is ERC721URIStorage, ReentrancyGuard {
    // register(), setAgentURI(), setAgentWallet(), getMetadata()
    // EIP-712 + ERC-1271 wallet verification
    // ERC-721 transfer with auto wallet clear
}
```

**Mở rộng cho Mode:**
```solidity
// Mode-specific metadata keys
"mode:points_boost"    => bool    // Agent có được boost Mode Points?
"mode:sfs_token_id"    => uint256 // SFS registration token ID
"mode:trading_agent"   => bool    // Là Mode AI Trading Agent?
"mode:verified"        => bool    // Verified by Mode team?
```

### 4.2 ReputationRegistry (kế thừa nguyên bản)

**Kế thừa từ ChaosChain:**
```solidity
contract ReputationRegistry {
    // giveFeedback(int128 value, uint8 decimals, string tag1, tag2)
    // revokeFeedback(), appendResponse()
    // getSummary(), readFeedback()
    // Signed fixed-point values: support cả positive và negative
}
```

**Chỉ deploy lại — không cần modify.** Cơ chế feedback chuẩn ERC-8004 đầy đủ.

### 4.3 ValidationRegistry (kế thừa + mở rộng MODE staking)

**Kế thừa từ ChaosChain:**
```solidity
contract ValidationRegistry {
    // validationRequest(), validationResponse()
    // getValidationStatus(), getSummary()
}
```

**Mở rộng: Validator Staking**
```solidity
// Validator phải stake MODE token để được làm validator
// Slashing nếu validator gian lận (response sai lệch)
// Rewards từ validation fees
mapping(address => uint256) public stakedMODE;
uint256 public minStake = 1000 * 1e18; // 1000 MODE

function stakeMODE(uint256 amount) external;
function unstakeMODE(uint256 amount) external;
function slashValidator(address validator, uint256 percentage) external onlyOwner;
```

### 4.4 Mode Integration Layer

**veMODE Connector:**
```solidity
// Agent reputation score ảnh hưởng đến veMODE rewards
// User stake MODE -> vote cho agent -> agent reputation tăng
// Agent có reputation cao được ưu tiên hiển thị
```

**SFS Registry Integration:**
```solidity
// Agent contracts register SFS để nhận sequencer fee sharing
// Tự động gọi SFS.register() khi mint agent NFT
```

---

## 5. Frontend DApp Design

### 5.1 Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Web3:** wagmi v2 + viem + RainbowKit
- **State:** React Query (server state) + Zustand (local state)
- **Styling:** Tailwind CSS + shadcn/ui
- **Deployment:** Vercel / Cloudflare Pages

### 5.2 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Agent Marketplace - browse, search, filter agents |
| `/agents` | Explorer | Grid/list view của tất cả agents |
| `/agents/[id]` | Agent Profile | Chi tiết agent: metadata, reputation, validations |
| `/register` | Registration Wizard | Mint agent NFT (multi-step form) |
| `/register/sfs` | SFS Registration | Đăng ký SFS cho agent contract |
| `/dashboard` | User Dashboard | Quản lý agents của user |
| `/dashboard/reputation` | Reputation Mgmt | Xem feedback, response, dispute |
| `/validators` | Validators List | Top validators, stake, performance |
| `/validators/stake` | Stake MODE | Stake MODE để làm validator |
| `/governance` | Governance | veMODE voting cho agent gauges |
| `/admin` | Admin Panel | Verify agents, manage config |

### 5.3 Registration Wizard Flow

```
Step 1: Connect Wallet ──> Step 2: Agent Info (name, desc, image)
Step 3: Service Endpoints (A2A, MCP, OASF URLs)
Step 4: Trust Model (reputation, crypto-economic, TEE)
Step 5: Mode Integrations (SFS, Points Boost, Trading Agent)
Step 6: Review & Sign (EIP-712) ──> Mint Agent NFT
```

### 5.4 Key UI Components
- **AgentCard** — Hiển thị agent trong grid/list
- **ReputationBadge** — Visual score (0-100) với color coding
- **ServiceTag** — Các service endpoints (A2A, MCP, etc.)
- **ValidationTimeline** — Lịch sử validation requests/responses
- **FeedbackForm** — Form give feedback với tags
- **StakeModal** — Stake/unstake MODE
- **SearchBar** — Tìm kiếm agent theo name, address, service

---

## 6. Backend / Indexer

### 6.1 The Graph Subgraph
```graphql
type Agent @entity {
  id: ID!                          # agentId
  owner: Bytes!
  tokenURI: String
  metadata: [MetadataEntry!]
  agentWallet: Bytes
  reputation: ReputationSummary
  validations: [Validation!]
  createdAt: BigInt!
}

type Feedback @entity {
  id: ID!
  agent: Agent!
  client: Bytes!
  value: BigInt!
  valueDecimals: Int!
  tag1: String
  tag2: String
  revoked: Boolean!
  blockNumber: BigInt!
}

type Validation @entity {
  id: ID!
  agent: Agent!
  validator: Bytes!
  response: Int!
  tag: String
  requestHash: Bytes!
  blockNumber: BigInt!
}
```

### 6.2 Agent Search API
- Full-text search trên agent name và description
- Filter by: service type, trust model, chain, reputation score
- Sort by: newest, highest reputation, most validated

### 6.3 IPFS Integration
- Agent metadata JSON stored on IPFS (via Pinata / web3.storage)
- Feedback evidence files on IPFS
- Validation evidence on IPFS

---

## 7. Mode-Specific Integrations

### 7.1 veMODE / Governance Integration
- Agents có thể được "gauge-voted" bởi veMODE holders
- Agent với nhiều vote → reputation bonus
- Tích hợp Hidden Hand bribe marketplace

### 7.2 Mode Points Boost
- Agent reputation score → multiplier cho Mode Points
- User tương tác với agent reputation cao → points boost

### 7.3 AI Trading Agent Bridge
- Mode AI Trading Agents có thể register ERC-8004 identity
- On-chain performance tracking cho trading agents
- Reputation dựa trên PnL history

### 7.4 SFS (Sequencer Fee Sharing)
- Agent contracts tự động register SFS
- Agent developers nhận fee share từ transactions

---

## 8. Security Architecture

### 8.1 Smart Contract Security

| Layer | Measure | Implementation |
|-------|---------|----------------|
| Reentrancy | CEI pattern + ReentrancyGuard | Tất cả external functions |
| Access Control | OpenZeppelin AccessControl | MINTER_ROLE, VALIDATOR_ROLE, PAUSER_ROLE |
| Signatures | EIP-712 typed data + ERC-1271 | setAgentWallet, feedback |
| Upgrade | Immutable contracts (non-proxy) | Không có proxy risks |
| Emergency | Pausable + Ownable2Step + Timelock | pause() cho critical issues |
| Self-protection | No self-feedback, no self-validation | IdentityRegistry check |

### 8.2 Known Attack Vectors & Mitigations

| Attack | Risk | Mitigation |
|--------|------|------------|
| Sybil reputation farming | Medium | Off-chain filtering, trusted reviewer sets |
| Signature replay | Medium | Nonce + chainID + deadline trong EIP-712 |
| Agent wallet theft | High | EIP-712 verification, hardware wallet |
| Validation manipulation | Medium | Staking requirement + slashing |
| Metadata spoofing | Low | IPFS content addressing |
| Front-running reputation | Low | Batch processing, commit-reveal |

### 8.3 Audit Roadmap
1. **Pre-audit:** Slither + Mythril static analysis (CI/CD)
2. **Fuzzing:** Echidna stateful fuzzing + Foundry fuzzing
3. **Formal verification:** Certora Prover cho core invariants
4. **Professional audit:** Firm with OP Stack experience
5. **Bug bounty:** Post-launch on immunefi / hackerone

### 8.4 Gas Optimization
- via-IR compilation (ChaosChain đã config)
- Packed structs cho storage
- Bytes32 tags thay vì strings where possible
- Batch operations cho frequent actions

---

## 9. Development Phases

### Phase 1: Foundation (Week 1-2)
- Fork chaoschain/trustless-agents-erc-ri
- Deploy lên Mode Testnet
- Verify contracts trên Mode Sepolia Explorer
- Viết integration tests cho Mode-specific features
- Setup CI/CD (Foundry test suite)

### Phase 2: Mode Integration (Week 3-4)
- Implement Mode Integration Layer contracts
  - veMODE connector
  - SFS registry integration
  - MODE staking cho validators
- Deploy + test trên testnet
- Security review (Slither + Echidna)

### Phase 3: Frontend MVP (Week 5-6)
- Next.js project setup + wagmi + RainbowKit
- Agent Marketplace (browse, search, filter)
- Registration Wizard (multi-step form)
- Agent Profile page
- IPFS integration for metadata

### Phase 4: Subgraph + API (Week 7-8)
- Deploy The Graph subgraph
- Agent Search API
- Real-time updates via WebSocket
- Dashboard for user's agents

### Phase 5: Mode Ecosystem (Week 9-10)
- Integrate Mode AI Trading Agents
- veMODE / Governance gauge integration
- Mode Points booster
- Validator staking dashboard

### Phase 6: Security + Launch (Week 11-12)
- Professional security audit
- Bug bounty program
- Mainnet deployment on Mode
- Documentation + developer guides
- Marketing + community

---

## 10. Tokenomics & Incentives

### 10.1 Validator Incentives
- Validators stake MODE để được chọn
- Earn fees từ validation requests
- Slashing nếu bị report gian lận

### 10.2 Agent Developer Incentives
- SFS fee sharing từ agent contract interactions
- Reputation = social capital → thu hút users
- Potential veMODE gauge rewards

### 10.3 User Incentives
- Discover và sử dụng AI agents đã được verify
- Reputation system giúp chọn agent đáng tin cậy
- Mode Points boost khi dùng agent uy tín

---

## 11. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| ERC-8004 spec changes | Medium | High | Theo dõi spec updates, upgrade strategy |
| Mode Network changes | Low | Medium | OP Stack compatible, multi-chain ready |
| Low adoption | Medium | High | Mode grant, ecosystem partnerships |
| Smart contract bug | Low | Critical | Multiple audits, bug bounty, immutable |
| Regulatory | Low | Medium | Non-custodial, no securities involved |
| Competitor deploys first | Medium | Medium | First-mover advantage on Mode, move fast |

---

## 12. References

### Open Source Repos
- ChaosChain Reference Implementation: https://github.com/chaoschain/trustless-agents-erc-ri
- Official ERC-8004: https://github.com/erc-8004/erc-8004-contracts
- Sperax UI: https://github.com/sperax/erc8004-agents

### Standards
- ERC-8004 Spec: https://eips.ethereum.org/EIPS/eip-8004
- ERC-721: https://eips.ethereum.org/EIPS/eip-721
- EIP-712: https://eips.ethereum.org/EIPS/eip-712

### Mode Network
- Docs: https://docs.mode.network
- Dev Onboarding: https://docs.mode.network/introduction/dev-onboarding-checklist.md
- Security: https://docs.mode.network/other-docs/general-security/quick-start.md
- SFS: https://docs.mode.network/tutorials/sfs-sequencer-fee-sharing/register-a-smart-contract.md

### Security Tools
- Slither: https://github.com/crytic/slither
- Echidna: https://github.com/crytic/echidna
- Certora: https://www.certora.com
- Foundry: https://book.getfoundry.sh
