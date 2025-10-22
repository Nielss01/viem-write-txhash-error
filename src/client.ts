import { http, createPublicClient, createWalletClient } from 'viem'
import { polygonAmoy } from 'viem/chains'
import { agentAndTrexOwner } from './account'


export const publicClient = createPublicClient({
  chain: polygonAmoy,
  transport: http(),
})
export const walletClient = createWalletClient({
  account: agentAndTrexOwner,
  chain: polygonAmoy,
  transport: http(),
})