import React, { useState, ChangeEvent, FormEvent } from "react";
import "./ContractForm.css";
import toast from "react-hot-toast";
import { ContractFormProps,FormData } from "../type";



const ContractForm: React.FC<ContractFormProps> = ({ setContract, goToDoc }) => {
  const [form, setForm] = useState<FormData>({
    contractType: "",
    Contractor: "",
    Signee: "",
    startDate: "",
    endDate: "",
    scope: "",
    extraClauses: "",
    tone: "standard",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await fetch("http://legal-bakend-env.eba-qxipzvpy.ap-south-1.elasticbeanstalk.com/api/contract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      toast.error("Server error. Please try again.");
      setLoading(false);
      return;
    }

    const data = await res.json();

    const contractId = data.contractId;
    if (!contractId) {
      toast.error("Contract ID missing!");
      setLoading(false);
      return;
    }

    toast.loading("Generating contract... Please wait.");

    const pollForResult = () => {
      const interval = setInterval(async () => {
        try {
          const checkRes = await fetch(
            `http://legal-bakend-env.eba-qxipzvpy.ap-south-1.elasticbeanstalk.com/api/contract/${contractId}`
          );
          const checkData = await checkRes.json();

          if (checkData.status === "done" || checkData.status === "error") {
            clearInterval(interval);
            toast.dismiss();

            if (checkData.status === "done") {
              setContract(checkData.content);
              toast.success("Contract generated successfully!");
              goToDoc();
            } else {
              toast.error("Failed to generate contract.");
            }
          }
        } catch (err) {
          clearInterval(interval);
          toast.error("Error checking contract status");
        }
      }, 5000);
    };

    pollForResult();

  } catch (error) {
    console.error("Error sending data:", error);
    toast.error("Network error! Please check your connection.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="page-container">
      <div className="form-wrapper">
        <h1 className="title">Draft a Contract</h1>

        <form onSubmit={handleSubmit}>
      
          <div className="form-group">
            <label className="label">Contract Type</label>
            <select
              name="contractType"
              onChange={handleChange}
              className="input"
              required
              value={form.contractType}
            >
              <option value="">Select type</option>
              <option value="nda">NDA</option>
              <option value="freelance">Freelance Contract</option>
              <option value="service">Service Agreement</option>
              <option value="rental">Rental Agreement</option>
              <option value="custom">Custom Contract</option>
            </select>
          </div>

          <div className="row">
            <div className="form-group">
              <label className="label">Contractor (Party A)</label>
              <input
                name="Contractor"
                onChange={handleChange}
                className="input"
                placeholder="Company or individual name"
                required
                value={form.Contractor}
              />
            </div>
            <div className="form-group">
              <label className="label">Signee (Party B)</label>
              <input
                name="Signee"
                onChange={handleChange}
                className="input"
                placeholder="Company or individual name"
                required
                value={form.Signee}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="label">Start Date</label>
            <input
              type="date"
              name="startDate"
              onChange={handleChange}
              className="input"
              required
              value={form.startDate}
            />
          </div>

          <div className="form-group">
            <label className="label">End Date</label>
            <input
              type="date"
              name="endDate"
              onChange={handleChange}
              className="input"
              required
              value={form.endDate}
            />
          </div>

          <div className="form-group">
            <label className="label">Purpose / Scope</label>
            <textarea
              name="scope"
              onChange={handleChange}
              rows={3}
              className="textarea"
              placeholder="Describe what this contract is about"
              required
              value={form.scope}
            />
          </div>

          <div className="form-group">
            <label className="label">Additional Clauses (optional)</label>
            <textarea
              name="extraClauses"
              onChange={handleChange}
              rows={2}
              className="textarea"
              placeholder="Confidentiality, IP ownership, arbitration, etc."
              value={form.extraClauses}
            />
          </div>

          <div className="form-group">
            <label className="label">Tone</label>
            <select
              name="tone"
              onChange={handleChange}
              className="input"
              required
              value={form.tone}
            >
              <option value="standard">Standard Legal</option>
              <option value="simple">Simple English</option>
              <option value="formal">Very Formal</option>
            </select>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate Contract"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContractForm;
