export const abis = {
 Token: {
    abi: [
      {
        inputs: [],
        name: 'AccountAlreadyHasRole',
        type: 'error',
      },
      {
        inputs: [],
        name: 'AccountDoesNotHaveRole',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'AddressNotAgent',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
          {
            internalType: 'string',
            name: '_reason',
            type: 'string',
          },
        ],
        name: 'AgentNotAuthorized',
        type: 'error',
      },
      {
        inputs: [],
        name: 'AlreadyInitialized',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: '_maxAmount',
            type: 'uint256',
          },
        ],
        name: 'AmountAboveFrozenTokens',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'uint256',
            name: '_maxSize',
            type: 'uint256',
          },
        ],
        name: 'ArraySizeLimited',
        type: 'error',
      },
      {
        inputs: [],
        name: 'CallerDoesNotHaveAgentRole',
        type: 'error',
      },
      {
        inputs: [],
        name: 'ComplianceNotFollowed',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'uint256',
            name: '_decimals',
            type: 'uint256',
          },
        ],
        name: 'DecimalsOutOfRange',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_user',
            type: 'address',
          },
        ],
        name: 'DefaultAllowanceAlreadyDisabled',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_user',
            type: 'address',
          },
        ],
        name: 'DefaultAllowanceAlreadyEnabled',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_target',
            type: 'address',
          },
        ],
        name: 'DefaultAllowanceAlreadySet',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'sender',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'balance',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'needed',
            type: 'uint256',
          },
        ],
        name: 'ERC20InsufficientBalance',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'receiver',
            type: 'address',
          },
        ],
        name: 'ERC20InvalidReceiver',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'sender',
            type: 'address',
          },
        ],
        name: 'ERC20InvalidSender',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'spender',
            type: 'address',
          },
        ],
        name: 'ERC20InvalidSpender',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
        ],
        name: 'ERC2612ExpiredSignature',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'signer',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
        ],
        name: 'ERC2612InvalidSigner',
        type: 'error',
      },
      {
        inputs: [],
        name: 'EmptyString',
        type: 'error',
      },
      {
        inputs: [],
        name: 'EnforcedPause',
        type: 'error',
      },
      {
        inputs: [],
        name: 'ExpectedPause',
        type: 'error',
      },
      {
        inputs: [],
        name: 'FrozenWallet',
        type: 'error',
      },
      {
        inputs: [],
        name: 'NoTokenToRecover',
        type: 'error',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'account',
            type: 'address',
          },
        ],
        name: 'OwnableUnauthorizedAccount',
        type: 'error',
      },
      {
        inputs: [],
        name: 'RecoveryNotPossible',
        type: 'error',
      },
      {
        inputs: [],
        name: 'TransferNotPossible',
        type: 'error',
      },
      {
        inputs: [],
        name: 'UnverifiedIdentity',
        type: 'error',
      },
      {
        inputs: [],
        name: 'ZeroAddress',
        type: 'error',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'bool',
            name: '_isFrozen',
            type: 'bool',
          },
          {
            indexed: true,
            internalType: 'address',
            name: '_owner',
            type: 'address',
          },
        ],
        name: 'AddressFrozen',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'AgentAdded',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'AgentRemoved',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disableMint',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disableBurn',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disableAddressFreeze',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disableForceTransfer',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disablePartialFreeze',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disablePause',
            type: 'bool',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_disableRecovery',
            type: 'bool',
          },
        ],
        name: 'AgentRestrictionsSet',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: 'spender',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'uint256',
            name: 'value',
            type: 'uint256',
          },
        ],
        name: 'Approval',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_compliance',
            type: 'address',
          },
        ],
        name: 'ComplianceAdded',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'address',
            name: '_to',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'bool',
            name: '_allowance',
            type: 'bool',
          },
        ],
        name: 'DefaultAllowance',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'address',
            name: '_user',
            type: 'address',
          },
        ],
        name: 'DefaultAllowanceDisabled',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'address',
            name: '_user',
            type: 'address',
          },
        ],
        name: 'DefaultAllowanceEnabled',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [],
        name: 'EIP712DomainChanged',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_identityRegistry',
            type: 'address',
          },
        ],
        name: 'IdentityRegistryAdded',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'uint8',
            name: 'version',
            type: 'uint8',
          },
        ],
        name: 'Initialized',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: 'previousOwner',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: 'newOwner',
            type: 'address',
          },
        ],
        name: 'OwnershipTransferStarted',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: 'previousOwner',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: 'newOwner',
            type: 'address',
          },
        ],
        name: 'OwnershipTransferred',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
        ],
        name: 'Paused',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_lostWallet',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: '_newWallet',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: '_investorOnchainID',
            type: 'address',
          },
        ],
        name: 'RecoverySuccess',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'TokensFrozen',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'TokensUnfrozen',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: true,
            internalType: 'address',
            name: 'from',
            type: 'address',
          },
          {
            indexed: true,
            internalType: 'address',
            name: 'to',
            type: 'address',
          },
          {
            indexed: false,
            internalType: 'uint256',
            name: 'value',
            type: 'uint256',
          },
        ],
        name: 'Transfer',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
        ],
        name: 'Unpaused',
        type: 'event',
      },
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: 'string',
            name: '_newName',
            type: 'string',
          },
          {
            indexed: false,
            internalType: 'string',
            name: '_newSymbol',
            type: 'string',
          },
          {
            indexed: false,
            internalType: 'uint8',
            name: '_newDecimals',
            type: 'uint8',
          },
          {
            indexed: false,
            internalType: 'string',
            name: '_newVersion',
            type: 'string',
          },
          {
            indexed: true,
            internalType: 'address',
            name: '_newOnchainID',
            type: 'address',
          },
        ],
        name: 'UpdatedTokenInformation',
        type: 'event',
      },
      {
        inputs: [],
        name: 'DOMAIN_SEPARATOR',
        outputs: [
          {
            internalType: 'bytes32',
            name: '',
            type: 'bytes32',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'acceptOwnership',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'addAgent',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_owner',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_spender',
            type: 'address',
          },
        ],
        name: 'allowance',
        outputs: [
          {
            internalType: 'uint256',
            name: '',
            type: 'uint256',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_spender',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'approve',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
        ],
        name: 'balanceOf',
        outputs: [
          {
            internalType: 'uint256',
            name: '',
            type: 'uint256',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_userAddresses',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchBurn',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_fromList',
            type: 'address[]',
          },
          {
            internalType: 'address[]',
            name: '_toList',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchForcedTransfer',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_userAddresses',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchFreezePartialTokens',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_toList',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchMint',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_userAddresses',
            type: 'address[]',
          },
          {
            internalType: 'bool[]',
            name: '_freeze',
            type: 'bool[]',
          },
        ],
        name: 'batchSetAddressFrozen',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_toList',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchTransfer',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address[]',
            name: '_userAddresses',
            type: 'address[]',
          },
          {
            internalType: 'uint256[]',
            name: '_amounts',
            type: 'uint256[]',
          },
        ],
        name: 'batchUnfreezePartialTokens',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'burn',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'compliance',
        outputs: [
          {
            internalType: 'contract IERC3643Compliance',
            name: '',
            type: 'address',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'decimals',
        outputs: [
          {
            internalType: 'uint8',
            name: '',
            type: 'uint8',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_spender',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_subtractedValue',
            type: 'uint256',
          },
        ],
        name: 'decreaseAllowance',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'disableDefaultAllowance',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'eip712Domain',
        outputs: [
          {
            internalType: 'bytes1',
            name: '_fields',
            type: 'bytes1',
          },
          {
            internalType: 'string',
            name: '_name',
            type: 'string',
          },
          {
            internalType: 'string',
            name: '_version',
            type: 'string',
          },
          {
            internalType: 'uint256',
            name: '_chainId',
            type: 'uint256',
          },
          {
            internalType: 'address',
            name: '_verifyingContract',
            type: 'address',
          },
          {
            internalType: 'bytes32',
            name: '_salt',
            type: 'bytes32',
          },
          {
            internalType: 'uint256[]',
            name: '_extensions',
            type: 'uint256[]',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'enableDefaultAllowance',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_from',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_to',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'forcedTransfer',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'freezePartialTokens',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'agent',
            type: 'address',
          },
        ],
        name: 'getAgentRestrictions',
        outputs: [
          {
            components: [
              {
                internalType: 'bool',
                name: 'disableMint',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableBurn',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disablePartialFreeze',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableAddressFreeze',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableRecovery',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableForceTransfer',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disablePause',
                type: 'bool',
              },
            ],
            internalType: 'struct TokenRoles',
            name: '',
            type: 'tuple',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
        ],
        name: 'getFrozenTokens',
        outputs: [
          {
            internalType: 'uint256',
            name: '',
            type: 'uint256',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'identityRegistry',
        outputs: [
          {
            internalType: 'contract IERC3643IdentityRegistry',
            name: '',
            type: 'address',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_spender',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_addedValue',
            type: 'uint256',
          },
        ],
        name: 'increaseAllowance',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_identityRegistry',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_compliance',
            type: 'address',
          },
          {
            internalType: 'string',
            name: '_name',
            type: 'string',
          },
          {
            internalType: 'string',
            name: '_symbol',
            type: 'string',
          },
          {
            internalType: 'uint8',
            name: '_decimals',
            type: 'uint8',
          },
          {
            internalType: 'address',
            name: '_onchainID',
            type: 'address',
          },
        ],
        name: 'init',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'isAgent',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
        ],
        name: 'isFrozen',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_to',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'mint',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'name',
        outputs: [
          {
            internalType: 'string',
            name: '',
            type: 'string',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
        ],
        name: 'nonces',
        outputs: [
          {
            internalType: 'uint256',
            name: '',
            type: 'uint256',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'onchainID',
        outputs: [
          {
            internalType: 'address',
            name: '',
            type: 'address',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'owner',
        outputs: [
          {
            internalType: 'address',
            name: '',
            type: 'address',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'pause',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'paused',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'spender',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'value',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'deadline',
            type: 'uint256',
          },
          {
            internalType: 'uint8',
            name: 'v',
            type: 'uint8',
          },
          {
            internalType: 'bytes32',
            name: 'r',
            type: 'bytes32',
          },
          {
            internalType: 'bytes32',
            name: 's',
            type: 'bytes32',
          },
        ],
        name: 'permit',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_lostWallet',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_newWallet',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_investorOnchainID',
            type: 'address',
          },
        ],
        name: 'recoveryAddress',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_agent',
            type: 'address',
          },
        ],
        name: 'removeAgent',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            internalType: 'bool',
            name: '_freeze',
            type: 'bool',
          },
        ],
        name: 'setAddressFrozen',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'agent',
            type: 'address',
          },
          {
            components: [
              {
                internalType: 'bool',
                name: 'disableMint',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableBurn',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disablePartialFreeze',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableAddressFreeze',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableRecovery',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disableForceTransfer',
                type: 'bool',
              },
              {
                internalType: 'bool',
                name: 'disablePause',
                type: 'bool',
              },
            ],
            internalType: 'struct TokenRoles',
            name: 'restrictions',
            type: 'tuple',
          },
        ],
        name: 'setAgentRestrictions',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'bool',
            name: '_allow',
            type: 'bool',
          },
          {
            internalType: 'address[]',
            name: '_targets',
            type: 'address[]',
          },
        ],
        name: 'setAllowanceForAll',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_compliance',
            type: 'address',
          },
        ],
        name: 'setCompliance',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_identityRegistry',
            type: 'address',
          },
        ],
        name: 'setIdentityRegistry',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'string',
            name: '_name',
            type: 'string',
          },
        ],
        name: 'setName',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_onchainID',
            type: 'address',
          },
        ],
        name: 'setOnchainID',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'string',
            name: '_symbol',
            type: 'string',
          },
        ],
        name: 'setSymbol',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'bytes4',
            name: 'interfaceId',
            type: 'bytes4',
          },
        ],
        name: 'supportsInterface',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'pure',
        type: 'function',
      },
      {
        inputs: [],
        name: 'symbol',
        outputs: [
          {
            internalType: 'string',
            name: '',
            type: 'string',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [],
        name: 'totalSupply',
        outputs: [
          {
            internalType: 'uint256',
            name: '',
            type: 'uint256',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_to',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'transfer',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_from',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '_to',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'transferFrom',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: 'newOwner',
            type: 'address',
          },
        ],
        name: 'transferOwnership',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [
          {
            internalType: 'address',
            name: '_userAddress',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: '_amount',
            type: 'uint256',
          },
        ],
        name: 'unfreezePartialTokens',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'unpause',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
      {
        inputs: [],
        name: 'version',
        outputs: [
          {
            internalType: 'string',
            name: '',
            type: 'string',
          },
        ],
        stateMutability: 'pure',
        type: 'function',
      },
    ],
    bytecode:
      '0x60808060405234601f5760ff19603d5416603d5561439490816100258239f35b600080fdfe608080604052600436101561001357600080fd5b600090813560e01c90816301ffc9a71461307a5750806306fdde031461304f578063095ea7b314613028578063125c4a3314612f8557806312a3f09514612f0b578063134e18f414612ede578063158b1a5714612ea557806318160ddd14612e875780631a7af37914612dd05780631fe56f7d14612d155780631ffbb06414612cf157806323b872dd14612cb8578063313ce56714612c975780633644e51514612c7c5780633950935114612c325780633d1ddc5b14612bac5780633f4ba83a14612b2f57806340c10f191461293a57806342a47abc1461287d5780634710362d1461279f5780634a6cc677146125d757806354fd4d50146125bb5780635c975abb146125985780636290865d1461256f578063685731071461231757806370a08231146122de57806379ba5097146122925780637ecebe001461223b5780638456cb59146121a457806384b0196e146120db57806384e79842146120435780638894eb5014611ef657806388d695b214611eab5780638da5cb5b14611e825780639285948a1461194757806395d89b411461186057806397a6278e146117bb5780639dc29fac146115db5780639fc1d0e7146115c1578063a457c2d714611564578063a9059cbb14611532578063aba6370514611505578063b84c8246146113bd578063c32bc8a514611346578063c47f0027146111c9578063c69c09cf146110ef578063cbf3f8611461107c578063d3e9afde14611000578063d505accf14610e9f578063d6f9a6c014610c9b578063dd62ed3e14610c66578063e583983614610c27578063f2fde38b14610b6b578063f898178914610a62578063f91b619c146103895763fc7e5fa81461028957600080fd5b3461038657610297366131d1565b929091845b8181106102a7578580f35b6102ba6102b582848661357b565b6135a1565b6102c582878761357b565b356102cf33613f36565b1561037757907fa065e63c631c86f1b9f66a4a2f63f2093bf1c2168d23290259dbd969e0222a4560206001949361031333604061030b33613d59565b0151156134cf565b610349818c888060a01b038716968782526035865261034183604080852054948b8152603c8a52205461352c565b82101561354f565b838b52603c825261035e8160408d205461352c565b848c52603c835260408c2055604051908152a20161029c565b634c127a6f60e11b8852600488fd5b80fd5b50346103865760c0366003190112610386576103a3613170565b906103ac61318b565b6044356001600160401b03811161073d576103cb90369060040161331b565b906064356001600160401b038111610a5e576103eb90369060040161331b565b936103f46132b9565b9060a4356001600160a01b0381168103610a5a5785549460ff8660081c161595868097610a4d575b8015610a36575b156109da5760ff1981166001178855866109c9575b506033546001600160a01b03166109bb576001600160a01b03831693841515806109a9575b1561099a5760405160208101906020825261048d8161047f604082018761312f565b03601f1981018352826132fa565b5190206040805160208082019081526000828401529181526104b06060826132fa565b51902014158061094e575b1561093f5760ff16906012821161092b5760ff885460081c16156108d2576104e2336140cf565b8051906001600160401b0382116108be5761050782610502603854613371565b613d06565b602090601f831160011461083b5761053792918a9183610795575b50508160011b916000199060031b1c19161790565b6038555b87516001600160401b0381116108275761055f8161055a603954613371565b613cb3565b6020601f82116001146107a0579080610594928a9b600198999a9b926107955750508160011b916000199060031b1c19161790565b6039555b603a54916101008560a81b039060081b16916affffffffffffffffffffff60a81b161717603a55603d54908260ff19831617603d556105d56140a6565b6101008360a81b039060081b16906affffffffffffffffffffff60a81b161717603d557fd2be862d755bca7e0d39772b2cab3a5578da9c285f69199f4c063c2294a7f36c8480a26106246140a6565b603e5483906001600160a01b03168061074c575b5050603e80546001600160a01b0319166001600160a01b03929092169182179055803b1561073d57604051631ffad50160e11b81523060048201528390818160248183875af1801561074157610728575b50807f7f3a888862559648ec01d97deb7b5012bff86dc91e654a1de397170db40e35b691a2603a5460008051602061431f8339815191526106e76106cb613842565b60405191829160ff60018060a01b038760081c16961683613865565b0390a26106f15780f35b61ff001981541681557f7f26b83ff96e1f2b6a682f133852f6798a09c465da95921460cefb3847402498602060405160018152a180f35b81610732916132fa565b61073d578238610689565b8280fd5b6040513d84823e3d90fd5b803b156107915781809160246040518094819363040db3b560e41b83523060048401525af1801561074157156106385781610786916132fa565b61073d578238610638565b5080fd5b015190503880610522565b603989527fdc16fef70f8d5ddbc01ee3d903d1e69c18a3c7be080eb86a81e0578814ee58d399601f1983168a5b81811061080f57509160019798999a9b9184899594106107f6575b505050811b01603955610598565b015160001960f88460031b161c191690553880806107e8565b838301518d556001909c019b602093840193016107cd565b634e487b7160e01b88526041600452602488fd5b60388a527f38395c5dceade9603479b177b68959049485df8aa97b39f3533039af5f4561999190601f1984168b5b8181106108a6575090846001959493921061088d575b505050811b0160385561053b565b015160001960f88460031b161c1916905538808061087f565b92936020600181928786015181550195019301610869565b634e487b7160e01b89526041600452602489fd5b60405162461bcd60e51b815260206004820152602b60248201527f496e697469616c697a61626c653a20636f6e7472616374206973206e6f74206960448201526a6e697469616c697a696e6760a81b6064820152608490fd5b63179a89b960e31b88526004829052602488fd5b63ecd7b0d160e01b8852600488fd5b5060405160208101906020825261096d8161047f8d604083019061312f565b5190206040805160208082019081526000828401529181526109906060826132fa565b51902014156104bb565b63d92e233d60e01b8852600488fd5b506001600160a01b038616151561045d565b62dc149f60e41b8752600487fd5b61ffff191661010117875538610438565b60405162461bcd60e51b815260206004820152602e60248201527f496e697469616c697a61626c653a20636f6e747261637420697320616c72656160448201526d191e481a5b9a5d1a585b1a5e995960921b6064820152608490fd5b50303b1580156104235750600160ff821614610423565b50600160ff82161061041c565b8580fd5b8380fd5b503461038657602036600319011261038657610a7c613170565b610a846140a6565b603e5482906001600160a01b031680610b26575b5050603e80546001600160a01b0319166001600160a01b03929092169182179055803b1561079157604051631ffad50160e11b81523060048201528290818160248183875af1801561074157610b11575b50807f7f3a888862559648ec01d97deb7b5012bff86dc91e654a1de397170db40e35b691a280f35b81610b1b916132fa565b610791578138610ae9565b803b156107915781809160246040518094819363040db3b560e41b83523060048401525af180156107415715610a985781610b60916132fa565b610791578138610a98565b503461038657602036600319011261038657610b85613170565b610b8d6140a6565b60008051602061433f8339815191525460a01c60ff1615610bce5760008051602061433f833981519152805460ff60a01b19169055610bcb906140cf565b80f35b60008051602061433f83398151915280546001600160a01b0319166001600160a01b039283169081179091556033549091167f38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e227008380a380f35b50346103865760203660031901126103865760209060ff906040906001600160a01b03610c52613170565b168152603b84522054166040519015158152f35b5034610386576040366003190112610386576020610c93610c85613170565b610c8d61318b565b90613e07565b604051908152f35b50346103865761010036600319011261038657610cb6613170565b60e03660231901126107915760405190610ccf826132c9565b610cd761325b565b8252604435908115158203610a5e5760208301918252606435928315158403610e9b5760408101938452608435908115158203610a5a576060810191825260a435928315158403610e97576080820193845260c435938415158503610e935760a0830194855260e435918215158303610e8f5760c08401928352610d596140a6565b610d6281613f36565b15610e74579160e09593917fda9a695b867723b36f9af030d3e5ec61c85d27f5b4778063669d407c33688f4a97959360018060a01b031698898b52603f60205260408b209351151596610dc188869060ff801983541691151516179055565b51151590845461ff008360081b169061ff001916178555511515938054955115159251151596511515935115159566ff0000000000008760301b169066ff000000000000199065ff0000000000199062ff00008960101b169064ffffff00001916171663ff0000008660181b16171664ff000000008960201b161765ff00000000008660281b1617179055604051968752602087015260408601526060850152608084015260a083015260c0820152a280f35b6322304c6960e21b89526001600160a01b0316600452602488fd5b8880fd5b8780fd5b8680fd5b8480fd5b50346103865760e036600319011261038657610eb9613170565b90610ec261318b565b6044359060643593610ed26132b9565b854211610fec57610fb0610fb89160018060a01b038416978888527f5ab42ced628888259c08ac98db1eb0cf702fc1501344311d8b100cd1bfe4bb0060205260408820908154916001830190556040519060208201927f6e71edae12b1b97f4d1f60370fef10105fa2faae0126114a169c64845d6126c984528b604084015260018060a01b038916606084015289608084015260a083015260c082015260c08152610f7e60e0826132fa565b519020610f89614029565b906040519161190160f01b83526002830152602282015260c43591604260a4359220614118565b9190916141a4565b6001600160a01b031694808603610fd55750610bcb939450613eae565b6325c0072360e11b85526004869052602452604484fd5b63313c898160e11b85526004869052602485fd5b5034610386578060031936011261038657338152604160205260ff60408220541661106957338152604160205260408120600160ff198254161790557fa9317ff94581c75df1ba79fba997c980f678a7f15383ff4f0b8005cc4c0d05a76020604051338152a180f35b6331c6b01360e01b815233600452602490fd5b503461038657602036600319011261038657611096613170565b61109e6140a6565b603d8054610100600160a81b031916600883901b610100600160a81b03161790556001600160a01b03167fd2be862d755bca7e0d39772b2cab3a5578da9c285f69199f4c063c2294a7f36c8280a280f35b503461038657604036600319011261038657611109613170565b61111161325b565b9061111b33613f36565b156111ba57606061112b33613d59565b015161116f576001600160a01b0316808352603b60205260408320805460ff191660ff8415151617905533911515906000805160206142df8339815191528480a480f35b6084604051630131a34d60e21b815233600482015260406024820152601760448201527f6164647265737320667265657a652064697361626c65640000000000000000006064820152fd5b634c127a6f60e11b8352600483fd5b5034610386576111d83661326a565b6111e39291926140a6565b60405160208101906111fa8161047f858886613c8b565b51902060408051602080820190815260008284015291815261121d6060826132fa565b51902014611337576001600160401b0381116113235761124281610502603854613371565b81601f82116001146112a2578190839461127094926112975750508160011b916000199060031b1c19161790565b6038555b603a5460008051602061431f8339815191526112916106cb613842565b0390a280f35b013590503880610522565b60388352601f198216937f38395c5dceade9603479b177b68959049485df8aa97b39f3533039af5f45619991845b86811061130b57508360019596106112f1575b505050811b01603855611274565b0135600019600384901b60f8161c191690553880806112e3565b909260206001819286860135815501940191016112d0565b634e487b7160e01b82526041600452602482fd5b63ecd7b0d160e01b8252600482fd5b50346103865760203660031901126103865760e061136a611365613170565b613d59565b60c06040519180511515835260208101511515602084015260408101511515604084015260608101511515606084015260808101511515608084015260a0810151151560a08401520151151560c0820152f35b5034610386576113cc3661326a565b6113d79291926140a6565b60405160208101906113ee8161047f858886613c8b565b5190206040805160208082019081526000828401529181526114116060826132fa565b51902014611337576001600160401b038111611323576114368161055a603954613371565b81601f8211600114611484578190839461146494926112975750508160011b916000199060031b1c19161790565b603955603a5460008051602061431f8339815191526112916106cb613842565b60398352601f198216937fdc16fef70f8d5ddbc01ee3d903d1e69c18a3c7be080eb86a81e0578814ee58d391845b8681106114ed57508360019596106114d3575b505050811b01603955611274565b0135600019600384901b60f8161c191690553880806114c5565b909260206001819286860135815501940191016114b2565b5034610386578060031936011261038657603a5460405160089190911c6001600160a01b03168152602090f35b503461038657604036600319011261038657602061155a611551613170565b60243590613aa1565b6040519015158152f35b5034610386576040366003190112610386576115b6906040611584613170565b9133815260366020522060018060a01b0382166000526020526115af604060002060243590546135b5565b9033613eae565b602060405160018152f35b503461038657602061155a6115d536613221565b916138f5565b5034610386576040366003190112610386576115f5613170565b60243561160133613f36565b156111ba57602061161133613d59565b01516117805782918260018060a01b038216808252603560205261164b84806040852054101583855260356020528560408620549161354f565b80825260356020528061166f6040842054828552603c6020526040852054906135b5565b808611611736575b5083611684911515613e85565b808252603560205261169a8460408420546135b5565b818352603560205260408320556116b3846037546135b5565b6037556000805160206142ff8339815191526020604051868152a3603e546001600160a01b031691823b156117315760405163469753b960e11b81526001600160a01b0392909216600483015260248201529082908290604490829084905af18015610741576117205750f35b8161172a916132fa565b6103865780f35b505050fd5b60206117516000805160206142bf83398151915292886135b5565b838652603c82526117668160408820546135b5565b848752603c83526040872055604051908152a28038611677565b6084604051630131a34d60e21b815233600482015260406024820152600d60448201526c189d5c9b88191a5cd8589b1959609a1b6064820152fd5b5034610386576020366003190112610386576117d5613170565b6117dd6140a6565b6001600160a01b038116908115611851576117f781613f36565b15611842576001600160a01b03166000908152603460205260409020805460ff191690557fed9c8ad8d5a0a66898ea49d2956929c93ae2e8bd50281b2ed897c5d1a6737e0b8280a280f35b6316e0e83160e31b8352600483fd5b63d92e233d60e01b8352600483fd5b503461038657806003193601126103865760405190806039549061188382613371565b808552916001811690811561192057506001146118c3575b6118bf846118ab818603826132fa565b60405191829160208352602083019061312f565b0390f35b603981527fdc16fef70f8d5ddbc01ee3d903d1e69c18a3c7be080eb86a81e0578814ee58d3939250905b808210611906575090915081016020016118ab8261189b565b9192600181602092548385880101520191019092916118ed565b60ff191660208087019190915292151560051b850190920192506118ab915083905061189b565b503461038657606036600319011261038657611961613170565b61196961318b565b906044356001600160a01b0381169190829003610a5e5761198933613f36565b15611e7357608061199933613d59565b0151611e34576001600160a01b0381168085526035602052604085205490919015611e2557603d54604051630bb7c8fd60e31b8152600481018490529060081c6001600160a01b0316602082602481845afa918215611e1a578792611df9575b508115611d9b575b5015611d8c5781855260356020526040852054828652603c602052611a3c604087205491848852603b6020528660ff60408a20541694613f93565b80611d13575b50611c91575b603d54604051630bb7c8fd60e31b81526004810183905260089190911c6001600160a01b031690602081602481855afa908115611c86578691611c67575b50611aca575b5060405160209490936001600160a01b031691907ff0c9129a94f30f1caaceb63e44b9811d0a3edf1d6c23757f346093af5553fed09080a460018152f35b604051630bb7c8fd60e31b81526001600160a01b03851660048201819052869291602081602481865afa908115611c2d578491611c38575b5015611b69575b5050603d5460081c6001600160a01b0316803b1561079157819060246040518094819363a8d29d1d60e01b83528760048401525af18015611b5e5715611a8c57611b548580926132fa565b610a5e5738611a8c565b6040513d87823e3d90fd5b604051637e42683b60e01b815260048101859052602081602481865afa908115611c2d578491611bf0575b50823b15610a5e57606484928361ffff95604051968795869463022a501f60e51b865260048601528b60248601521660448401525af1801561074157611bdb575b80611b09565b81611be5916132fa565b610a5e578338611bd5565b90506020813d602011611c25575b81611c0b602093836132fa565b81010312610a5e575161ffff81168103610a5e5738611b94565b3d9150611bfe565b6040513d86823e3d90fd5b611c5a915060203d602011611c60575b611c5281836132fa565b8101906135c2565b38611b02565b503d611c48565b611c80915060203d602011611c6057611c5281836132fa565b38611a86565b6040513d88823e3d90fd5b808452603b60205260408420805460ff191690553084826000805160206142df8339815191528280a46001600160a01b038316808552603b602052604085205460ff1615611ce0575b50611a48565b808552603b60205260408520600160ff19825416179055600130916000805160206142df8339815191528780a438611cda565b828652603c602052856040812055826000805160206142bf8339815191526020604051848152a27fa065e63c631c86f1b9f66a4a2f63f2093bf1c2168d23290259dbd969e0222a45602060018060a01b03871692838952603c825260408920611d7d82825461352c565b9055604051908152a238611a42565b6335a39e3360e11b8552600485fd5b604051630bb7c8fd60e31b81526001600160a01b03871660048201529150602090829060249082905afa908115611c86578691611dda575b5038611a01565b611df3915060203d602011611c6057611c5281836132fa565b38611dd3565b611e1391925060203d602011611c6057611c5281836132fa565b90386119f9565b6040513d89823e3d90fd5b6377a3c6cd60e11b8552600485fd5b6084604051630131a34d60e21b81523360048201526040602482015260116044820152701c9958dbdd995c9e48191a5cd8589b1959607a1b6064820152fd5b634c127a6f60e11b8452600484fd5b50346103865780600319360112610386576033546040516001600160a01b039091168152602090f35b503461038657611eba366131d1565b9091845b818110611ec9578580f35b80611eef611edd6102b5600194868a61357b565b611ee883878961357b565b3590613aa1565b5001611ebe565b5034610386576040366003190112610386576004358015159081810361073d576024356001600160401b038111610a5e57611f359036906004016131a1565b90611f3e6140a6565b6064821161203057845b828110611f53578580f35b6001600160a01b03611f696102b583868661357b565b16865260406020528460ff604088205416151514611f8b6102b583868661357b565b9061201557506001906001600160a01b03611faa6102b583878761357b565b1687526040602052611fcb85604089209060ff801983541691151516179055565b7fe9ac5ba4d616445eb91f58070621d0816643fe70e1a8b3b9e6d623c8559b014f6040611ffc6102b584888861357b565b815190858060a01b03168152886020820152a101611f48565b6320f818b360e21b87526001600160a01b0316600452602486fd5b6256d7c760e01b85526064600452602485fd5b50346103865760203660031901126103865761205d613170565b6120656140a6565b6001600160a01b0381169081156118515761207f81613f36565b6120cc576001600160a01b03166000908152603460205260409020805460ff191660011790557ff68e73cec97f2d70aa641fb26e87a4383686e2efacb648f2165aeb02ac562ec58280a280f35b638cf3b1cb60e01b8352600483fd5b50346103865780600319360112610386576040516121489161210782612100816133ab565b03836132fa565b61210f613842565b9060206121566040519361212383866132fa565b8385526000368137604051968796600f60f81b885260e08589015260e088019061312f565b90868203604088015261312f565b904660608601523060808601528260a086015284820360c08601528080855193848152019401925b82811061218d57505050500390f35b83518552869550938101939281019260010161217e565b50346103865780600319360112610386576121be33613f36565b1561222c57603d5460ff811661221d576001906121e83360c06121e033613d59565b0151156138a7565b60ff191617603d557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a2586020604051338152a180f35b63d93c066560e01b8252600482fd5b634c127a6f60e11b8152600490fd5b503461038657602036600319011261038657604060209161225a613170565b6001600160a01b031681527f5ab42ced628888259c08ac98db1eb0cf702fc1501344311d8b100cd1bfe4bb0083522054604051908152f35b503461038657806003193601126103865760008051602061433f833981519152546001600160a01b031633036122cb57610bcb336140cf565b63118cdaa760e01b815233600452602490fd5b5034610386576020366003190112610386576020906040906001600160a01b03612306613170565b168152603583522054604051908152f35b503461038657612326366131d1565b929091845b818110612336578580f35b6123446102b582848661357b565b61234f82878761357b565b359061235a33613f36565b156103775761236833613d59565b5161253457603d5460405163b9209e3360e01b81526001600160a01b0383811660048301819052926020918391602491839160081c165afa9081156124fc578a91612516575b501561250757603e546040516372331c7360e11b8152600060048201526001600160a01b03848116602483015260448201869052909160209183916064918391165afa9081156124fc578a916124de575b50156124cf579081612415828b95941515613f6a565b6124218360375461352c565b603755808452603560205261243a83604086205461352c565b81855260356020526040852055836000805160206142ff8339815191526020604051868152a3603e546001600160a01b031691823b15610a5e57604051635f8dead360e01b81526001600160a01b0392909216600483015260248201529082908290604490829084905af18015610741576124ba575b505060010161232b565b816124c4916132fa565b610a5a5785386124b0565b630290850560e41b8952600489fd5b6124f6915060203d8111611c6057611c5281836132fa565b386123ff565b6040513d8c823e3d90fd5b631630428960e21b8952600489fd5b61252e915060203d8111611c6057611c5281836132fa565b386123ae565b6084604051630131a34d60e21b815233600482015260406024820152600d60448201526c1b5a5b9d08191a5cd8589b1959609a1b6064820152fd5b5034610386578060031936011261038657603e546040516001600160a01b039091168152602090f35b5034610386578060031936011261038657602060ff603d54166040519015158152f35b50346103865780600319360112610386576118bf6118ab613842565b5034610386576125e6366131d1565b929091845b8181106125f6578580f35b6126046102b582848661357b565b61260f82878761357b565b3561261933613f36565b1561037757602061262933613d59565b01516117805787918260018060a01b038216808252603560205261266384806040852054101583855260356020528560408620549161354f565b8082526035602052806126876040842054828552603c6020526040852054906135b5565b808611612755575b508361269c911515613e85565b80825260356020526126b28460408420546135b5565b818352603560205260408320556126cb846037546135b5565b6037556000805160206142ff8339815191526020604051868152a3603e546001600160a01b031691823b15610a5e5760405163469753b960e11b81526001600160a01b0392909216600483015260248201529082908290604490829084905af1801561074157612740575b50506001016125eb565b8161274a916132fa565b610a5a578538612736565b60206127706000805160206142bf83398151915292886135b5565b838652603c82526127858160408820546135b5565b848752603c83526040872055604051908152a2803861268f565b5034610386576127ae366131d1565b909291845b8181106127be578580f35b6127cc6102b582848761357b565b6127d782858861357b565b35906127e233613f36565b15610377576127f633604061030b33613d59565b60018060a01b031690818852603c60205280604089205410828952603c6020526040892054906128655750906000805160206142bf833981519152602060019493838b52603c825261284c8160408d20546135b5565b848c52603c835260408c2055604051908152a2016127b3565b63245de53960e01b8952600491909152602452604487fd5b5034610386576060366003190112610386576004356001600160401b038111610791576128ae9036906004016131a1565b6024356001600160401b038111610a5e576128cd9036906004016131a1565b6044929192356001600160401b038111610a5a576128ef9036906004016131a1565b919092865b8181106128ff578780f35b806129336129136102b5600194868c61357b565b6129216102b584888c61357b565b61292c84898b61357b565b35916138f5565b50016128f4565b503461038657604036600319011261038657612954613170565b6024359061296133613f36565b156111ba5761296f33613d59565b5161253457603d5460405163b9209e3360e01b81526001600160a01b0383811660048301819052926020918391602491839160081c165afa908115611b5e578591612b10575b5015612b0157603e546040516372331c7360e11b8152600060048201526001600160a01b03848116602483015260448201869052909160209183916064918391165afa908115611b5e578591612ae2575b5015612ad3579081612a1b8286941515613f6a565b612a278460375461352c565b6037558083526035602052612a4084604085205461352c565b81845260356020526040842055826000805160206142ff8339815191526020604051878152a3603e546001600160a01b031692833b1561073d57604051635f8dead360e01b81526001600160a01b0392909216600483015260248201529181908390604490829084905af18015612ac657612ab85780f35b612ac1916132fa565b388180f35b50604051903d90823e3d90fd5b630290850560e41b8452600484fd5b612afb915060203d602011611c6057611c5281836132fa565b38612a06565b631630428960e21b8452600484fd5b612b29915060203d602011611c6057611c5281836132fa565b386129b5565b5034610386578060031936011261038657612b4933613f36565b1561222c57603d5460ff811615612b9d57612b693360c06121e033613d59565b60ff1916603d557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa6020604051338152a180f35b638dfc202b60e01b8252600482fd5b503461038657602036600319011261038657612bc6613170565b612bce6140a6565b603a8054610100600160a81b0319811660089390931b610100600160a81b0316929092179081905560008051602061431f8339815191529060ff90611291612c14613842565b60405160089390931c6001600160a01b031695929384931683613865565b5034610386576040366003190112610386576115b6906115af6040612c55613170565b338452603660209081528285206001600160a01b038316865290529220546024359061352c565b50346103865780600319360112610386576020610c93614029565b5034610386578060031936011261038657602060ff603a5416604051908152f35b503461038657612cc736613221565b9260ff603d9392935416612ce257602061155a8585856135da565b63d93c066560e01b8152600490fd5b503461038657602036600319011261038657602061155a612d10613170565b613f36565b503461038657604036600319011261038657612d2f613170565b60243590612d3c33613f36565b156111ba57612d5033604061030b33613d59565b60018060a01b031690818352603c60205280604084205410828452603c602052604084205490612db8575060206000805160206142bf83398151915291838552603c8252612da28160408720546135b5565b848652603c83526040862055604051908152a280f35b63245de53960e01b8452600491909152602452604482fd5b503461038657612ddf366131d1565b909291845b818110612def578580f35b612dfd6102b582848761357b565b90612e0981858861357b565b35801515808203610e8f57612e1d33613f36565b15612e78576060612e2d33613d59565b015161116f57612e5e600194858060a01b031692838b52603b60205260408b209060ff801983541691151516179055565b33916000805160206142df8339815191528a80a401612de4565b634c127a6f60e11b8952600489fd5b50346103865780600319360112610386576020603754604051908152f35b5034610386576020366003190112610386576020906040906001600160a01b03612ecd613170565b168152603c83522054604051908152f35b5034610386578060031936011261038657603d5460405160089190911c6001600160a01b03168152602090f35b5034610386578060031936011261038657338152604160205260ff60408220541615612f725733815260416020526040812060ff1981541690557f7c1473c302d32603a55942fb26883aa39b7882015db25df6c14f07d4eca808d26020604051338152a180f35b63cf4a795160e01b815233600452602490fd5b503461038657604036600319011261038657612f9f613170565b602435612fab33613f36565b156111ba5760207fa065e63c631c86f1b9f66a4a2f63f2093bf1c2168d23290259dbd969e0222a4591612fe333604061030b33613d59565b6130138160018060a01b0386169586885260358552604088205490878952603c86526103418360408b205461352c565b838552603c8252612da281604087205461352c565b5034610386576040366003190112610386576115b6613045613170565b6024359033613eae565b50346103865780600319360112610386576118bf6040516118ab81613073816133ab565b03826132fa565b9050346107915760203660031901126107915760043563ffffffff60e01b811680910361073d57602092506336372b0760e01b811490811561311e575b811561310d575b81156130fc575b81156130eb575b81156130da575b5015158152f35b634ec7fbed60e11b149050386130d3565b632e5f651360e21b811491506130cc565b6301ffc9a760e01b811491506130c5565b6307f5828d60e41b811491506130be565b632e066d3f60e11b811491506130b7565b919082519283825260005b84811061315b575050826000602080949584010152601f8019910116010190565b8060208092840101518282860101520161313a565b600435906001600160a01b038216820361318657565b600080fd5b602435906001600160a01b038216820361318657565b9181601f84011215613186578235916001600160401b038311613186576020808501948460051b01011161318657565b6040600319820112613186576004356001600160401b03811161318657816131fb916004016131a1565b92909291602435906001600160401b0382116131865761321d916004016131a1565b9091565b6060906003190112613186576004356001600160a01b038116810361318657906024356001600160a01b0381168103613186579060443590565b60243590811515820361318657565b906020600319830112613186576004356001600160401b0381116131865782602382011215613186578060040135926001600160401b0384116131865760248483010111613186576024019190565b6084359060ff8216820361318657565b60e081019081106001600160401b038211176132e457604052565b634e487b7160e01b600052604160045260246000fd5b90601f801991011681019081106001600160401b038211176132e457604052565b81601f82011215613186578035906001600160401b0382116132e4576040519261334f601f8401601f1916602001856132fa565b8284526020838301011161318657816000926020809301838601378301015290565b90600182811c921680156133a1575b602083101461338b57565b634e487b7160e01b600052602260045260246000fd5b91607f1691613380565b603854600092916133bb82613371565b808252916001811690811561343057506001146133d6575050565b603860009081529293509091907f38395c5dceade9603479b177b68959049485df8aa97b39f3533039af5f4561995b838310613416575060209250010190565b600181602092949394548385870101520191019190613405565b9050602093945060ff929192191683830152151560051b010190565b6000929181549161345c83613371565b80835292600181169081156134b2575060011461347857505050565b60009081526020812093945091925b838310613498575060209250010190565b600181602092949394548385870101520191019190613487565b915050602093945060ff929192191683830152151560051b010190565b156134d75750565b60408051630131a34d60e21b81526001600160a01b0390921660048301526024820152601760448201527f7061727469616c20667265657a652064697361626c65640000000000000000006064820152608490fd5b9190820180921161353957565b634e487b7160e01b600052601160045260246000fd5b1561355957505050565b63391434e360e21b60005260018060a01b031660045260245260445260646000fd5b919081101561358b5760051b0190565b634e487b7160e01b600052603260045260246000fd5b356001600160a01b03811681036131865790565b9190820391821161353957565b90816020910312613186575180151581036131865790565b6001600160a01b0382166000818152603b6020526040812054909493919060ff161580613822575b156138135760018060a01b038316908186526035602052613642856136386040892054858a52603c60205260408a2054906135b5565b868183111561354f565b603d5460405163b9209e3360e01b815260048101929092526020908290602490829060081c6001600160a01b03165afa908115611c865786916137f4575b5080613782575b61369a57633a16373360e11b8552600485fd5b338552604060205260ff60408620541615801561376c575b613735575b506136c3838284613f93565b603e546001600160a01b031691823b15610e9b576040516322ebca6d60e21b81526001600160a01b03918216600482015291166024820152604481019290925282908290818381606481015b03925af1801561074157613725575b5050600190565b8161372f916132fa565b3861371e565b845260366020526040842060018060a01b033316855260205261376661375f8460408720546135b5565b3384613eae565b386136b7565b50808552604160205260ff6040862054166136b2565b50603e546040516372331c7360e11b81526001600160a01b038581166004830152848116602483015260448201879052909160209183916064918391165afa908115611c865786916137d5575b50613687565b6137ee915060203d602011611c6057611c5281836132fa565b386137cf565b61380d915060203d602011611c6057611c5281836132fa565b38613680565b63542cf0c160e01b8552600485fd5b506001600160a01b0383168552603b602052604085205460ff1615613602565b604051906138516040836132fa565b6005825264342e312e3360d81b6020830152565b916138a4926080815260ff61389061388160808401603861344c565b8381036020850152603961344c565b93166040820152606081840391015261312f565b90565b156138af5750565b60408051630131a34d60e21b81526001600160a01b0390921660048301526024820152600e60448201526d1c185d5cd948191a5cd8589b195960921b6064820152608490fd5b919061390033613f36565b1561390e576138a49261391f565b634c127a6f60e11b60005260046000fd5b91909160a061392d33613d59565b015192600093613a5d5760018060a01b038216808552603560205261396884806040882054101583885260356020528560408920549161354f565b808552603560205261398b6040862054828752603c6020526040872054906135b5565b808511613a13575b5050603d5460405163b9209e3360e01b81526001600160a01b03838116600483015290916020918391602491839160081c165afa908115611b5e5785916139f4575b506139e957633a16373360e11b8452600484fd5b6136c3838284613f93565b613a0d915060203d602011611c6057611c5281836132fa565b386139d5565b6020613a2e6000805160206142bf83398151915292876135b5565b838852603c8252613a438160408a20546135b5565b848952603c83526040892055604051908152a23880613993565b6084604051630131a34d60e21b8152336004820152604060248201526016604482015275199bdc98d9551c985b9cd9995c88191a5cd8589b195960521b6064820152fd5b9060ff603d5416613ab5576138a491613ac6565b63d93c066560e01b60005260046000fd5b6001600160a01b0381166000818152603b6020526040812054909392919060ff161580613c74575b15613c65573384526035602052613b2483613b1a6040872054338852603c6020526040882054906135b5565b338183111561354f565b603d5460405163b9209e3360e01b815260048101929092526020908290602490829060081c6001600160a01b03165afa908115611c2d578491613c46575b5080613bd6575b613b7c57633a16373360e11b8352600483fd5b613b87828233613f93565b603e546001600160a01b031690813b15610a5e576040516322ebca6d60e21b81523360048201526001600160a01b0390911660248201526044810192909252829082908183816064810161370f565b50603e546040516372331c7360e11b81523360048201526001600160a01b03838116602483015260448201859052909160209183916064918391165afa908115611c2d578491613c27575b50613b69565b613c40915060203d602011611c6057611c5281836132fa565b38613c21565b613c5f915060203d602011611c6057611c5281836132fa565b38613b62565b63542cf0c160e01b8452600484fd5b50338452603b60205260ff60408520541615613aee565b90918060409360208452816020850152848401376000828201840152601f01601f1916010190565b601f8111613cbf575050565b60396000526020600020906020601f840160051c83019310613cfc575b601f0160051c01905b818110613cf0575050565b60008155600101613ce5565b9091508190613cdc565b601f8111613d12575050565b60386000526020600020906020601f840160051c83019310613d4f575b601f0160051c01905b818110613d43575050565b60008155600101613d38565b9091508190613d2f565b600060c0604051613d69816132c9565b8281528260208201528260408201528260608201528260808201528260a0820152015260018060a01b0316600052603f602052604060002060ff60405191613db0836132c9565b5481811615158352818160081c1615156020840152818160101c1615156040840152818160181c1615156060840152818160201c1615156080840152818160281c16151560a084015260301c16151560c082015290565b6001600160a01b03821660009081526040602081905290205460ff1680613e62575b613e5a5760018060a01b0316600052603660205260406000209060018060a01b031660005260205260406000205490565b505060001990565b506001600160a01b03811660009081526041602052604090205460ff1615613e29565b15613e8d5750565b634a1406b160e11b60009081526001600160a01b0391909116600452602490fd5b90916001600160a01b03909116908115613f21576001600160a01b038316927f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92591602091613efe90861515613e85565b8360005260368252604060002085600052825280604060002055604051908152a3565b50634b637e8f60e11b60005260045260246000fd5b6001600160a01b03168015613f5957600052603460205260ff6040600020541690565b63d92e233d60e01b60005260046000fd5b15613f725750565b63ec442f0560e01b60009081526001600160a01b0391909116600452602490fd5b90916001600160a01b038216916000805160206142ff83398151915291602091613fbf90851515613e85565b6001600160a01b03851694613fd690861515613f6a565b8360005260358252613fed816040600020546135b5565b846000526035835260406000205584600052603582526140128160406000205461352c565b8560005260358352604060002055604051908152a3565b60405161403981613073816133ab565b60208151910120614048613842565b602081519101206040519060208201927f8b73c3c69bb8fe3d512ecc4cf759cc79239f7b179b0ffacaa9a75d522b39400f8452604083015260608201524660808201523060a082015260a081526140a060c0826132fa565b51902090565b6033546001600160a01b031633036140ba57565b63118cdaa760e01b6000523360045260246000fd5b603380546001600160a01b039283166001600160a01b0319821681179092559091167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0600080a3565b7f7fffffffffffffffffffffffffffffff5d576e7357a4501ddfe92f46681b20a084116141985760209360009360ff60809460405194855216868401526040830152606082015282805260015afa1561418c576000516001600160a01b038116156141835790600090565b50600090600190565b6040513d6000823e3d90fd5b50505050600090600390565b60058110156142a857806141b55750565b600181036142025760405162461bcd60e51b815260206004820152601860248201527f45434453413a20696e76616c6964207369676e617475726500000000000000006044820152606490fd5b6002810361424f5760405162461bcd60e51b815260206004820152601f60248201527f45434453413a20696e76616c6964207369676e6174757265206c656e677468006044820152606490fd5b60031461425857565b60405162461bcd60e51b815260206004820152602260248201527f45434453413a20696e76616c6964207369676e6174757265202773272076616c604482015261756560f01b6064820152608490fd5b634e487b7160e01b600052602160045260246000fdfe9bed35cb62ad0dba04f9d5bfee4b5bc91443e77da8a65c4c84834c51bb08b0d67fa523c84ab8d7fc5b72f08b9e46dbbf10c39e119a075b3e317002d14bc9f436ddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef6a1105ac8148a3c319adbc369f9072573e8a11d3a3d195e067e7c40767ec54d1f884bc24c65bf3f3f1b08b7d7d8b8501513020c4ac5dcfbd3ab31169dcd7c41ea26469706673582212200be4bc15cc0086aece95ca15d0b08d8319efecf4796c7342c231ecbdb77e7ca264736f6c634300081b0033',
  },
}
