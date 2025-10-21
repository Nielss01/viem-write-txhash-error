import { http, createPublicClient, createWalletClient } from 'viem'
import { polygonAmoy } from 'viem/chains'
import { agentAndTrexOwner } from './account'

const rpcUrl = `https://rpc-amoy.polygon.technology`

export const publicClient = createPublicClient({
  chain: polygonAmoy,
  transport: http(rpcUrl),
})
export const walletClient = createWalletClient({
  account: agentAndTrexOwner,
  chain: polygonAmoy,
  transport: http(rpcUrl),
})