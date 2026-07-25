import { useState } from "react";
import { companies } from "../data/companies";

export default function Home() {
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  return (
    <div style={{ padding: "40px" }}>
      <h1>Healthcare Product Explorer</h1>

      {companies.map((company) => (
        <div
          key={company.id}
          onClick={() => setSelectedCompany(company.id)}
          style={{
            border:
              selectedCompany === company.id
                ? "2px solid #4f46e5"
                : "1px solid #ccc",
            borderRadius: "8px",
            padding: "16px",
            marginTop: "16px",
            cursor: "pointer",
            background:
              selectedCompany === company.id ? "#1e1b4b" : "transparent",
            transition: "0.2s",
          }}
        >
          <h2>{company.name}</h2>
          <p>{company.category}</p>
        </div>
      ))}
    </div>
  );
}
