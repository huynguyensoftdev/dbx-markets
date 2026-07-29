// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "../interfaces/ISFS.sol";
import "../IdentityRegistry.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract SFSConnector is ReentrancyGuard {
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

    function registerSFS(uint256 agentId, address recipient) external nonReentrant returns (uint256) {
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
