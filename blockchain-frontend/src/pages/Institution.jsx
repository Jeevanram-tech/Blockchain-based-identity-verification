import { useState } from "react";
import { getContract } from "../utils/contract";
import { hashFile } from "../utils/hash";

export default function Institution() {
  const [step, setStep] = useState(1);
  const [student, setStudent] = useState("");
  const [file, setFile] = useState(null);
  const [qualification, setQualification] = useState("");
  const [status, setStatus] = useState("");

  async function upload() {
    try {
      setStatus("HASHING");
      setStep(4);

      const hash = await hashFile(file);
      const contract = await getContract();

      setStatus("BLOCKCHAIN");
      const tx = await contract.uploadCertificate(student, hash, qualification);
      await tx.wait();

      setStatus("SUCCESS");
      setStep(5);
    } catch {
      setStatus("FAILED");
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        Institution Issuer Panel
      </h2>

      {/* Stepper */}
      <div className="flex justify-between text-xs">
        {["Student", "File", "Qualification", "Blockchain", "Done"].map(
          (s, i) => (
            <div
              key={i}
              className={`flex-1 text-center ${
                step > i ? "text-green-400" : "text-gray-500"
              }`}
            >
              ●
              <div>{s}</div>
            </div>
          )
        )}
      </div>

      {step === 1 && (
        <>
          <input
            className="input"
            placeholder="Student Wallet Address"
            onChange={e => setStudent(e.target.value)}
          />
          <button className="btn" onClick={() => setStep(2)}>
            Continue
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            type="file"
            className="w-full text-sm"
            onChange={e => setFile(e.target.files[0])}
          />
          <button className="btn mt-4" onClick={() => setStep(3)}>
            Continue
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <input
            className="input"
            placeholder="Qualification"
            onChange={e => setQualification(e.target.value)}
          />
          <button className="btn" onClick={upload}>
            Issue Certificate
          </button>
        </>
      )}

      {step >= 4 && (
        <div className="bg-black/40 rounded-xl p-4 space-y-2">
          <Status label="Hashing certificate" done={status !== "HASHING"} />
          <Status label="Sending transaction" done={status === "SUCCESS"} />
          <Status label="Stored on blockchain" done={status === "SUCCESS"} />
        </div>
      )}

      {status === "SUCCESS" && (
        <p className="text-center text-green-400 font-semibold">
          ✅ Certificate Issued Successfully
        </p>
      )}
    </div>
  );
}

function Status({ label, done }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-3 h-3 rounded-full ${
          done ? "bg-green-400" : "bg-yellow-400 animate-pulse"
        }`}
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}
