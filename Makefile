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
