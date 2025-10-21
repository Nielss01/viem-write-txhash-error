export class TransactionHashResponse {
  txHash: `0x${string}`;

  constructor(txHash: `0x${string}`) {
    this.txHash = txHash;
  }
}