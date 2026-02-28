import { ethers } from "ethers";

export async function getWallet() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  return (await signer.getAddress()).toLowerCase();
}
