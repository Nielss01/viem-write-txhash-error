
import { Hex } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { createNonceManager, jsonRpc } from 'viem/nonce'


export const nonceManager = createNonceManager({
  source: jsonRpc(),
})

//If you remove the nonce manager, the issue does not occur anymore

export const agentAndTrexOwner = privateKeyToAccount('0x0edbf18630fbb7af725d473a996a5e2a74beedb13e33ad1976efbfa3e84d4332' as Hex, {
  nonceManager,
})
