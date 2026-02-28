import { useState } from "react";
import { getContract } from "../utils/contract";

export default function Developer() {
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");

  async function addInstitution() {
    try {
      setStatus("PROCESSING");
      const contract = await getContract();
      const tx = await contract.addInstitution(address);
      await tx.wait();
      setStatus("SUCCESS");
    } catch {
      setStatus("FAILED");
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        Developer Settings
      </h2>

      <input
        className="input"
        placeholder="Institution Wallet Address"
        onChange={e => setAddress(e.target.value)}
      />

      <button className="btn" onClick={addInstitution}>
        Add Institution
      </button>

      {status === "PROCESSING" && (
        <p className="text-yellow-400 text-center">
          ⏳ Processing…
        </p>
      )}
      {status === "SUCCESS" && (
        <p className="text-green-400 text-center">
          ✅ Institution added
        </p>
      )}
      {status === "FAILED" && (
        <p className="text-red-400 text-center">
          ❌ Only admin can do this
        </p>
      )}
    </div>
  );
}
