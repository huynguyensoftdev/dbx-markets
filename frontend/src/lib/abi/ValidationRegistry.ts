export const validationRegistryAbi = [
  {
    type: "function",
    name: "getSummary",
    inputs: [
      { name: "agentId", type: "uint256", internalType: "uint256" },
      {
        name: "validatorAddresses",
        type: "address[]",
        internalType: "address[]",
      },
      { name: "tag", type: "string", internalType: "string" },
    ],
    outputs: [
      { name: "count", type: "uint64", internalType: "uint64" },
      {
        name: "averageResponse",
        type: "uint8",
        internalType: "uint8",
      },
    ],
    stateMutability: "view",
  },
] as const;
