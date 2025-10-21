import { Injectable } from '@nestjs/common';
import { abis } from './abi';
import { getContract, } from 'viem';
import { publicClient, walletClient } from './client';
import { TransactionHashResponse } from './type';

const tokenAddress = '0x914dba91dd57d68c9e2826c9e2007ec6bb3d79ec' as `0x${string}`;

@Injectable()
export class AppService {


async unpause(): Promise<TransactionHashResponse> {

  const contract = getContract({
    address: tokenAddress,
    abi: abis.Token.abi,
    client: {
      public: publicClient,
      wallet: walletClient,
    },
  })
  const txHash = await contract.write.unpause()
  console.log('Unpaused token, txHash:', txHash)

  await publicClient.waitForTransactionReceipt({ hash: txHash })
  return { txHash }
}

  async pause(): Promise<TransactionHashResponse> {

    const contract = getContract({
      address: tokenAddress,
      abi: abis.Token.abi,
      client: {
        public: publicClient,
        wallet: walletClient,
      },
    })

    const txHash = await contract.write.pause()
    console.log('Paused token, txHash:', txHash)
    await publicClient.waitForTransactionReceipt({ hash: txHash })
    return {
      txHash,
    }
  }


}
