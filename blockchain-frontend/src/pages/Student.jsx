import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { Copy, Check } from "lucide-react";

export default function Student() {
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      if (!window.ethereum) return;
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      setAddress(await signer.getAddress());
    }
    load();
  }, []);

  async function copyToClipboard() {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        Student Blockchain Identity
      </h2>

      <div
        onClick={copyToClipboard}
        className="bg-linear-to-br from-black to-gray-800 p-6 rounded-2xl shadow-xl cursor-pointer hover:opacity-90 transition"
        title="Click to copy"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">Wallet Address</p>

          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4 text-gray-400" />
          )}
        </div>

        <p className="text-sm font-mono break-all select-none mt-2">
          {address || "Connect MetaMask"}
        </p>

        {copied && (
          <p className="text-xs text-green-400 mt-2">
            Copied to clipboard
          </p>
        )}
      </div>

      <p className="text-xs text-gray-400 text-center">
        Immutable • Verifiable • Decentralized
      </p>
    </div>
  );
}
