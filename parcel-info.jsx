import { useState } from "react";

const SAMPLE_PARCEL = {
  parcelId: "WP/COL/THI/GN-452/P-1078",
  surveyPlan: "SP/2023/COL/4521",
  surveyDate: "2023-08-15",
  deedNo: "D-2019/4782",
  registrationDate: "2019-03-22",
  landRegistryFolio: "FR/COL/2019/8834",
  province: "Western Province",
  district: "Colombo",
  divisionalSecretariat: "Thimbirigasyaya",
  gnDivision: "Narahenpita South (452)",
  gnOfficer: "H.M. Karunaratne",
  wardNo: "12",
  streetAddress: "No. 47/2, Bauddhaloka Mawatha, Colombo 07",
  owners: [
    { name: "W.A. Perera", nic: "199234500123", share: "1/2", since: "2019" },
    { name: "K.D. Silva", nic: "198712300456", share: "1/2", since: "2019" },
  ],
  extent: { acres: 0, roods: 1, perches: 22.5, sqMeters: 726.8 },
  landUse: "Residential",
  zoning: "Residential Zone - Medium Density (R2)",
  buildingCoverage: "65%",
  floorAreaRatio: "2.5",
  assessmentNo: "COL/THI/2024/A-3892",
  annualValue: 480000,
  rates: 24000,
  ratesPaidUpto: "2024-Q2",
  encumbrances: [
    { type: "Mortgage", institution: "Bank of Ceylon", amount: "LKR 8,500,000", date: "2019-04-10" },
  ],
  boundaries: { north: "P-1077 (D. Fernando)", south: "Bauddhaloka Mawatha (40ft Road)", east: "P-1079 (Municipal Land)", west: "P-1076 (S. Jayawardena)" },
  elevation: "8m MSL",
  terrain: "Flat",
  floodZone: "Zone B (Low Risk)",
  soilType: "Laterite",
  utilities: ["Electricity (LECO)", "Pipe-borne Water (NWSDB)", "Sewerage", "Telephone"],
  roadFrontage: "12.2m on Bauddhaloka Mawatha",
  accessRoad: "Class A - National Highway",
  lastUpdated: "2024-11-28",
  status: "Active",
};

const StatusBadge = ({ status }) => {
  const colors = {
    Active: { bg: "#0d3", text: "#041" },
    Disputed: { bg: "#fc3", text: "#530" },
    Subdivided: { bg: "#5bf", text: "#024" },
    Acquired: { bg: "#f55", text: "#fff" },
  };
  const c = colors[status] || colors.Active;
  return (
    <span style={{ background: c.bg, color: c.text, padding: "3px 12px", borderRadius: "3px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      {status}
    </span>
  );
};

const SectionHeader = ({ icon, title, subtitle }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", paddingBottom: "10px", borderBottom: "2px solid #1a3a2a" }}>
    <span style={{ fontSize: "20px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f2a1c", borderRadius: "6px", border: "1px solid #1a4a30" }}>{icon}</span>
    <div>
      <div style={{ fontSize: "14px", fontWeight: 700, color: "#a8e6c0", letterSpacing: "0.04em", fontFamily: "'DM Sans', sans-serif" }}>{title}</div>
      {subtitle && <div style={{ fontSize: "11px", color: "#5a8a70", marginTop: "1px" }}>{subtitle}</div>}
    </div>
  </div>
);

const Field = ({ label, value, mono, highlight, wide }) => (
  <div style={{ gridColumn: wide ? "1 / -1" : undefined, minWidth: 0 }}>
    <div style={{ fontSize: "10px", color: "#5a8a70", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px", fontWeight: 600 }}>{label}</div>
    <div style={{
      fontSize: "13px",
      color: highlight ? "#6fe8a0" : "#d0ead8",
      fontFamily: mono ? "'JetBrains Mono', 'Fira Code', monospace" : "'DM Sans', sans-serif",
      fontWeight: highlight ? 700 : 500,
      wordBreak: "break-word",
      lineHeight: 1.5,
    }}>{value || "—"}</div>
  </div>
);

const FieldGrid = ({ children, cols = 3 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "16px 24px" }}>
    {children}
  </div>
);

const TabButton = ({ active, label, onClick, count }) => (
  <button
    onClick={onClick}
    style={{
      background: active ? "#1a4a30" : "transparent",
      color: active ? "#6fe8a0" : "#5a8a70",
      border: active ? "1px solid #2a6a45" : "1px solid transparent",
      borderRadius: "6px",
      padding: "8px 16px",
      cursor: "pointer",
      fontSize: "12px",
      fontWeight: 600,
      fontFamily: "'DM Sans', sans-serif",
      letterSpacing: "0.03em",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    }}
  >
    {label}
    {count !== undefined && (
      <span style={{ background: active ? "#6fe8a0" : "#1a3a2a", color: active ? "#041" : "#5a8a70", borderRadius: "10px", padding: "1px 7px", fontSize: "10px", fontWeight: 700 }}>{count}</span>
    )}
  </button>
);

export default function ParcelInfoPanel() {
  const [activeTab, setActiveTab] = useState("overview");
  const p = SAMPLE_PARCEL;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "ownership", label: "Ownership", count: p.owners.length },
    { id: "land", label: "Land Details" },
    { id: "admin", label: "Administrative" },
    { id: "valuation", label: "Valuation" },
    { id: "encumbrances", label: "Legal", count: p.encumbrances.length },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#060e09", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Topographic background pattern */}
      <div style={{ position: "fixed", inset: 0, opacity: 0.03, backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 200 Q100 150 200 200 T400 200' stroke='%2300ff80' fill='none' stroke-width='1'/%3E%3Cpath d='M0 180 Q100 130 200 180 T400 180' stroke='%2300ff80' fill='none' stroke-width='0.5'/%3E%3Cpath d='M0 220 Q100 170 200 220 T400 220' stroke='%2300ff80' fill='none' stroke-width='0.5'/%3E%3Cpath d='M0 100 Q100 60 200 100 T400 100' stroke='%2300ff80' fill='none' stroke-width='1'/%3E%3Cpath d='M0 300 Q100 260 200 300 T400 300' stroke='%2300ff80' fill='none' stroke-width='0.8'/%3E%3C/svg%3E")`, backgroundSize: "400px 400px", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "960px", margin: "0 auto", padding: "24px 20px" }}>

        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span style={{ fontSize: "10px", color: "#3a6a50", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Sri Lanka Land Information System</span>
            <span style={{ width: "1px", height: "12px", background: "#1a3a2a" }} />
            <span style={{ fontSize: "10px", color: "#3a6a50", letterSpacing: "0.08em" }}>Parcel Registry</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#d0ead8", margin: 0, letterSpacing: "-0.02em" }}>
                Parcel Information
              </h1>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", color: "#6fe8a0", marginTop: "4px", fontWeight: 600 }}>
                {p.parcelId}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <StatusBadge status={p.status} />
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em" }}>Last Updated</div>
                <div style={{ fontSize: "12px", color: "#7aaa90", fontFamily: "'JetBrains Mono', monospace" }}>{p.lastUpdated}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1px",
          background: "#1a3a2a",
          borderRadius: "10px",
          overflow: "hidden",
          marginBottom: "24px",
        }}>
          {[
            { label: "Extent", value: `${p.extent.roods}R ${p.extent.perches}P`, sub: `${p.extent.sqMeters} m²` },
            { label: "Land Use", value: p.landUse },
            { label: "District", value: p.district },
            { label: "DS Division", value: p.divisionalSecretariat },
            { label: "GN Division", value: p.gnDivision.split("(")[0].trim() },
          ].map((item, i) => (
            <div key={i} style={{ background: "#0a1a10", padding: "14px 16px" }}>
              <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px", fontWeight: 600 }}>{item.label}</div>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#a8e6c0" }}>{item.value}</div>
              {item.sub && <div style={{ fontSize: "11px", color: "#5a8a70", marginTop: "2px" }}>{item.sub}</div>}
            </div>
          ))}
        </div>

        {/* Tab Bar */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "20px", overflowX: "auto", paddingBottom: "4px" }}>
          {tabs.map((tab) => (
            <TabButton key={tab.id} active={activeTab === tab.id} label={tab.label} count={tab.count} onClick={() => setActiveTab(tab.id)} />
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ background: "#0a1a10", borderRadius: "12px", border: "1px solid #1a3a2a", padding: "24px" }}>

          {activeTab === "overview" && (
            <div>
              <SectionHeader icon="📋" title="PARCEL OVERVIEW" subtitle="General identification and survey details" />
              <FieldGrid>
                <Field label="Parcel ID" value={p.parcelId} mono highlight />
                <Field label="Survey Plan No." value={p.surveyPlan} mono />
                <Field label="Survey Date" value={p.surveyDate} mono />
                <Field label="Deed Number" value={p.deedNo} mono />
                <Field label="Registration Date" value={p.registrationDate} mono />
                <Field label="Land Registry Folio" value={p.landRegistryFolio} mono />
                <Field label="Street Address" value={p.streetAddress} wide />
              </FieldGrid>

              <div style={{ marginTop: "28px" }}>
                <SectionHeader icon="🗺️" title="BOUNDARIES" subtitle="Adjoining parcels and road boundaries" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {Object.entries(p.boundaries).map(([dir, val]) => (
                    <div key={dir} style={{ background: "#0f2a1c", border: "1px solid #1a3a2a", borderRadius: "8px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{
                        width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center",
                        background: "#1a4a30", borderRadius: "6px", fontSize: "13px", fontWeight: 800, color: "#6fe8a0",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {dir[0].toUpperCase()}
                      </span>
                      <div>
                        <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>
                          {dir.charAt(0).toUpperCase() + dir.slice(1)}
                        </div>
                        <div style={{ fontSize: "12px", color: "#d0ead8", marginTop: "2px" }}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "ownership" && (
            <div>
              <SectionHeader icon="👤" title="OWNERSHIP DETAILS" subtitle="Current registered owners and their shares" />
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {p.owners.map((owner, i) => (
                  <div key={i} style={{
                    background: "#0f2a1c", border: "1px solid #1a3a2a", borderRadius: "10px", padding: "20px",
                    display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", alignItems: "start"
                  }}>
                    <div>
                      <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Owner Name</div>
                      <div style={{ fontSize: "15px", color: "#a8e6c0", fontWeight: 700, marginTop: "4px" }}>{owner.name}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>NIC Number</div>
                      <div style={{ fontSize: "13px", color: "#d0ead8", fontFamily: "'JetBrains Mono', monospace", marginTop: "4px" }}>{owner.nic}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Share</div>
                      <div style={{ fontSize: "15px", color: "#6fe8a0", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginTop: "4px" }}>{owner.share}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Since</div>
                      <div style={{ fontSize: "13px", color: "#d0ead8", fontFamily: "'JetBrains Mono', monospace", marginTop: "4px" }}>{owner.since}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "land" && (
            <div>
              <SectionHeader icon="🌍" title="LAND CHARACTERISTICS" subtitle="Physical attributes and extent details" />
              <FieldGrid>
                <Field label="Acres" value={`${p.extent.acres} Ac`} mono />
                <Field label="Roods" value={`${p.extent.roods} Rd`} mono />
                <Field label="Perches" value={`${p.extent.perches} P`} mono highlight />
                <Field label="Square Meters" value={`${p.extent.sqMeters} m²`} mono />
                <Field label="Elevation" value={p.elevation} />
                <Field label="Terrain" value={p.terrain} />
                <Field label="Flood Zone" value={p.floodZone} />
                <Field label="Soil Type" value={p.soilType} />
                <Field label="Road Frontage" value={p.roadFrontage} />
                <Field label="Access Road Class" value={p.accessRoad} />
              </FieldGrid>

              <div style={{ marginTop: "28px" }}>
                <SectionHeader icon="🔌" title="UTILITIES & SERVICES" subtitle="Available infrastructure connections" />
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {p.utilities.map((u, i) => (
                    <span key={i} style={{
                      background: "#1a4a30", border: "1px solid #2a6a45", borderRadius: "6px",
                      padding: "8px 14px", fontSize: "12px", color: "#a8e6c0", fontWeight: 500
                    }}>
                      ✓ {u}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: "28px" }}>
                <SectionHeader icon="🏗️" title="ZONING & PLANNING" subtitle="Urban development authority regulations" />
                <FieldGrid cols={2}>
                  <Field label="Zoning Classification" value={p.zoning} highlight />
                  <Field label="Land Use" value={p.landUse} />
                  <Field label="Max Building Coverage" value={p.buildingCoverage} mono />
                  <Field label="Floor Area Ratio (FAR)" value={p.floorAreaRatio} mono />
                </FieldGrid>
              </div>
            </div>
          )}

          {activeTab === "admin" && (
            <div>
              <SectionHeader icon="🏛️" title="ADMINISTRATIVE HIERARCHY" subtitle="Local government administrative boundaries" />

              {/* Hierarchy Visual */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "24px" }}>
                {[
                  { level: "Province", value: p.province, color: "#6fe8a0" },
                  { level: "District", value: p.district, color: "#5ad890" },
                  { level: "Divisional Secretariat", value: p.divisionalSecretariat, color: "#48c880" },
                  { level: "GN Division", value: p.gnDivision, color: "#38b870" },
                  { level: "Ward", value: `Ward No. ${p.wardNo}`, color: "#28a860" },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: "16px",
                    background: "#0f2a1c", border: "1px solid #1a3a2a",
                    borderRadius: i === 0 ? "10px 10px 4px 4px" : i === 4 ? "4px 4px 10px 10px" : "4px",
                    padding: "14px 20px",
                    marginLeft: `${i * 16}px`,
                  }}>
                    <div style={{
                      width: "8px", height: "8px", borderRadius: "50%", background: item.color,
                      boxShadow: `0 0 8px ${item.color}40`,
                    }} />
                    <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, minWidth: "160px" }}>
                      {item.level}
                    </div>
                    <div style={{ fontSize: "14px", color: item.color, fontWeight: 700 }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <SectionHeader icon="👨‍💼" title="GN OFFICER" subtitle="Assigned Grama Niladhari officer" />
              <FieldGrid cols={2}>
                <Field label="GN Officer Name" value={p.gnOfficer} />
                <Field label="GN Division Code" value={p.gnDivision} mono />
              </FieldGrid>
            </div>
          )}

          {activeTab === "valuation" && (
            <div>
              <SectionHeader icon="💰" title="VALUATION & ASSESSMENT" subtitle="Government property assessment and rates" />

              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "24px",
              }}>
                {[
                  { label: "Annual Value", value: `LKR ${p.annualValue.toLocaleString()}`, accent: true },
                  { label: "Annual Rates", value: `LKR ${p.rates.toLocaleString()}` },
                  { label: "Rates Paid Up To", value: p.ratesPaidUpto },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: item.accent ? "linear-gradient(135deg, #1a4a30, #0f3020)" : "#0f2a1c",
                    border: item.accent ? "1px solid #2a6a45" : "1px solid #1a3a2a",
                    borderRadius: "10px", padding: "20px", textAlign: "center",
                  }}>
                    <div style={{ fontSize: "10px", color: "#3a6a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "8px" }}>{item.label}</div>
                    <div style={{
                      fontSize: item.accent ? "22px" : "18px",
                      fontWeight: 800,
                      color: item.accent ? "#6fe8a0" : "#a8e6c0",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <FieldGrid cols={2}>
                <Field label="Assessment Number" value={p.assessmentNo} mono />
                <Field label="Land Registry Folio" value={p.landRegistryFolio} mono />
              </FieldGrid>
            </div>
          )}

          {activeTab === "encumbrances" && (
            <div>
              <SectionHeader icon="⚖️" title="ENCUMBRANCES & LEGAL" subtitle="Mortgages, liens, and legal restrictions" />
              {p.encumbrances.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {p.encumbrances.map((enc, i) => (
                    <div key={i} style={{
                      background: "#1a1a0f", border: "1px solid #3a3a1a", borderRadius: "10px",
                      padding: "20px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px"
                    }}>
                      <div>
                        <div style={{ fontSize: "10px", color: "#8a8a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Type</div>
                        <div style={{ fontSize: "14px", color: "#e6e6a0", fontWeight: 700, marginTop: "4px" }}>{enc.type}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "10px", color: "#8a8a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Institution</div>
                        <div style={{ fontSize: "13px", color: "#d0d0a8", marginTop: "4px" }}>{enc.institution}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "10px", color: "#8a8a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Amount</div>
                        <div style={{ fontSize: "13px", color: "#e6e6a0", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, marginTop: "4px" }}>{enc.amount}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "10px", color: "#8a8a50", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Date</div>
                        <div style={{ fontSize: "13px", color: "#d0d0a8", fontFamily: "'JetBrains Mono', monospace", marginTop: "4px" }}>{enc.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px", color: "#5a8a70" }}>
                  No encumbrances registered against this parcel.
                </div>
              )}

              <div style={{ marginTop: "28px" }}>
                <SectionHeader icon="📄" title="DEED INFORMATION" subtitle="Title registration details" />
                <FieldGrid cols={2}>
                  <Field label="Deed Number" value={p.deedNo} mono highlight />
                  <Field label="Registration Date" value={p.registrationDate} mono />
                  <Field label="Land Registry Folio" value={p.landRegistryFolio} mono />
                  <Field label="Survey Plan" value={p.surveyPlan} mono />
                </FieldGrid>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "20px", padding: "16px 20px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderTop: "1px solid #1a3a2a",
        }}>
          <div style={{ fontSize: "10px", color: "#2a5a3a", letterSpacing: "0.08em" }}>
            Generated from Sri Lanka Land Information System • Local Government Authority
          </div>
          <div style={{ fontSize: "10px", color: "#2a5a3a", fontFamily: "'JetBrains Mono', monospace" }}>
            v2.1.0
          </div>
        </div>
      </div>
    </div>
  );
}
