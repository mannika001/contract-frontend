import React, { useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import ContractForm from "./Components/ContractForm";
import LegalDocView from "./Components/LegalDocView";
import { Toaster } from "react-hot-toast";

type Tab = "form" | "legalDoc";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("form");
  const [contract, setContract] = useState<string>("");

  const docRef = useRef<HTMLDivElement | null>(null);

  const goToDoc = () => {
    setActiveTab("legalDoc");
    setTimeout(() => {
      docRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <div>
      <Toaster position="top-right" />
      <Navbar active={activeTab} setActive={setActiveTab} />

      <div style={{ padding: "20px" }}>
        {activeTab === "form" && (
          <ContractForm setContract={setContract} goToDoc={goToDoc} />
        )}

        {activeTab === "legalDoc" && (
          <div ref={docRef}>
            <LegalDocView contract={contract} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
