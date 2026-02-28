import { useState } from "react";
import { getContract } from "../utils/contract";
import { hashFile } from "../utils/hash";

export default function Recruiter() {
  const [student, setStudent] = useState("");
  const [file, setFile] = useState(null);
  const [stage, setStage] = useState("");
  const [verdict, setVerdict] = useState("");

  async function verify() {
    try {
      setStage("HASHING");
      const hash = await hashFile(file);

      setStage("VERIFYING");
      const contract = await getContract();
      const [valid, qualification] =
        await contract.verifyStudent(student, hash);

      setVerdict(valid ? `STUDENT AUTHORIZED ✅ (${qualification})` : "STUDENT NOT AUTHORIZED ❌");
      setStage("DONE");
    } catch {
      setVerdict("VERIFICATION FAILED");
      setStage("DONE");
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        Recruiter Verification Engine
      </h2>

      <input
        className="input"
        placeholder="Student Wallet Address"
        onChange={e => setStudent(e.target.value)}
      />

      <input
        type="file"
        className="w-full text-sm"
        onChange={e => setFile(e.target.files[0])}
      />

      <button className="btn" onClick={verify}>
        Run Verification
      </button>

      {stage && (
        <div className="bg-black/40 rounded-xl p-4 space-y-2">
          <Stage label="Hashing certificate" active={stage === "HASHING"} />
          <Stage label="Comparing with blockchain" active={stage === "VERIFYING"} />
          <Stage label="Final verdict" active={stage === "DONE"} />
        </div>
      )}

      {verdict && (
        <p
          className={`text-center text-xl font-bold ${
            verdict.includes("✅")
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {verdict}
        </p>
      )}
    </div>
  );
}

function Stage({ label, active }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-3 h-3 rounded-full ${
          active ? "bg-yellow-400 animate-pulse" : "bg-gray-500"
        }`}
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}
