import React, { JSX } from "react";
import "./LegalDocView.css";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph } from "docx";
import { LegalDocViewProps } from "../type";


const LegalDocView: React.FC<LegalDocViewProps> = ({ contract }) => {
  const safeContract = contract?.trim() || "";

  const downloadWord = () => {
    if (!safeContract) return; 

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: safeContract.split("\n").map((line) => new Paragraph(line)),
        },
      ],
    });

    Packer.toBlob(doc).then((blob) => {
      saveAs(blob, "contract.docx");
    });
  };

  return (
    <div className="legal-doc-container">
      <div className="legal-doc-header">
        <h2>Generated Legal Document</h2>
{/* download button */}
        <button
          onClick={downloadWord}
          className={`download-btn ${!safeContract ? "disabled" : ""}`}
          disabled={!safeContract}
        >
       💾 Download
        </button>
      </div>
{/* contract will come here */}
      <div className="legal-doc-box">
        {safeContract ? (
          safeContract
        ) : (
          <div className="no-doc-text">
            No legal document generated yet. Please submit the form.
          </div>
        )}
      </div>
    </div>
  );
};

export default LegalDocView;
