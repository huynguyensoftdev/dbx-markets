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
        vm.expectRevert(SFSConnector.NotAgentOwner.selector);
        connector.registerSFS(agentId, address(2));
    }

    function test_GetSFSMapping() public {
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");

        vm.prank(address(1));
        uint256 sfsTokenId = connector.registerSFS(agentId, address(1));

        assertEq(connector.getSFSTokenId(agentId), sfsTokenId);
    }

    function test_GetAgentId() public {
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");
        vm.prank(address(1));
        uint256 sfsTokenId = connector.registerSFS(agentId, address(1));
        assertEq(connector.getAgentId(sfsTokenId), agentId);
    }

    function test_RevertWhen_AlreadyRegistered() public {
        vm.prank(address(1));
        uint256 agentId = identity.register("ipfs://test.json");
        vm.prank(address(1));
        connector.registerSFS(agentId, address(1));
        vm.prank(address(1));
        vm.expectRevert(SFSConnector.AlreadyRegistered.selector);
        connector.registerSFS(agentId, address(1));
    }
}
