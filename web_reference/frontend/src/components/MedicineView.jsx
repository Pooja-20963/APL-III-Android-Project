// import React, { useState } from "react";
// import "../styles/MedicineView.css"; // linked CSS file

// const MedicineView = () => {
//   // Sample dummy data (replace later with API or backend)
//   const [medicines] = useState([
//     {
//       id: 1,
//       drug_name: "Paracetamol",
//       drug_class: "Analgesic",
//       side_effects: "Nausea, Rash",
//       used_for: "Fever, Headache",
//       dosage_form: "Tablet",
//       dose: "500 mg",
//       price: 25.0,
//     },
//     {
//       id: 2,
//       drug_name: "Amoxicillin",
//       drug_class: "Antibiotic",
//       side_effects: "Diarrhea, Dizziness",
//       used_for: "Bacterial Infections",
//       dosage_form: "Capsule",
//       dose: "250 mg",
//       price: 60.0,
//     },
//     {
//       id: 3,
//       drug_name: "Cetirizine",
//       drug_class: "Antihistamine",
//       side_effects: "Sleepiness, Dry Mouth",
//       used_for: "Allergies, Cold",
//       dosage_form: "Tablet",
//       dose: "10 mg",
//       price: 15.0,
//     },
//   ]);

//   const [searchTerm, setSearchTerm] = useState("");

//   // Filter medicines based on search input
//   const filteredMedicines = medicines.filter((medicine) =>
//     Object.values(medicine)
//       .join(" ")
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="medview-body">
//       <header className="medview-header">Medicines</header>

//       <div className="medview-search-container">
//         <input
//           type="text"
//           placeholder="Search for medicines..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       <div className="medview-table-container">
//         <table className="medview-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Drug Name</th>
//               <th>Drug Class (Category)</th>
//               <th>Side Effects</th>
//               <th>Used For (Purpose)</th>
//               <th>Dosage Form</th>
//               <th>Dose</th>
//               <th>Price (₹)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredMedicines.length > 0 ? (
//               filteredMedicines.map((medicine) => (
//                 <tr key={medicine.id}>
//                   <td>{medicine.id}</td>
//                   <td>{medicine.drug_name}</td>
//                   <td>{medicine.drug_class}</td>
//                   <td>{medicine.side_effects}</td>
//                   <td>{medicine.used_for}</td>
//                   <td>{medicine.dosage_form}</td>
//                   <td>{medicine.dose}</td>
//                   <td>{medicine.price.toFixed(2)}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8">No medicines found.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MedicineView;


import React, { useState, useEffect } from "react";
import "../styles/MedicineView.css";

const MedicineView = () => {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Fetch medicines from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch medicines");
        return res.json();
      })
      .then((data) => setMedicines(data))
      .catch((err) => console.error("Error fetching medicines:", err));
  }, []);

  // 🔍 Filter search
  const filteredMedicines = medicines.filter((medicine) =>
    Object.values(medicine)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="medview-body">
      <header className="medview-header">Available Medicines</header>

      <div className="medview-search-container">
        <input
          type="text"
          placeholder="Search medicine..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="medview-table-container">
        <table className="medview-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Drug Name</th>
              <th>Drug Class</th>
              <th>Used For</th>
              <th>Dosage</th>
              <th>Form</th>
              <th>Price (₹)</th>
              <th>Side Effects</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.length > 0 ? (
              filteredMedicines.map((medicine) => (
                <tr key={medicine.medicineId}>
                  <td>{medicine.medicineId}</td>
                  <td>{medicine.drugName}</td>
                  <td>{medicine.drugClass}</td>
                  <td>{medicine.usedFor}</td>
                  <td>{medicine.dose}</td>
                  <td>{medicine.dosageForm}</td>
                  <td>{medicine.price}</td>
                  <td>{medicine.sideEffects}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No medicines found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MedicineView;

