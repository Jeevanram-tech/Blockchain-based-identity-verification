import { ethers } from "ethers";
import abi from "../abi/IdentityVerification.json";

export const CONTRACT_ADDRESS =
 "0x1101eBAb706455D560492179108ACf771958E01D";

export async function getContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();

  return new ethers.Contract(
    CONTRACT_ADDRESS,
    abi,
    signer
  );
}
