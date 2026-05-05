import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../styles/AdminDashboard.css";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";



const AdminDashboard = () => {
  const [activeModal, setActiveModal] = useState(null);
    // Update Medicine form states
  const [medicineId, setMedicineId] = useState("");
  const [updateField, setUpdateField] = useState("");
  const [updateValue, setUpdateValue] = useState("");
  const [adminProfile, setAdminProfile] = useState({
    name: "Admin",
    email: "admin@pharmapulse.com",
    phone: "9876543210",
    address: "Head Office, Pune, Maharashtra",
  });

  const [orderStats, setOrderStats] = useState([]);
  const [topMedicines, setTopMedicines] = useState([]);
  const [medicineCategories, setMedicineCategories] = useState([]);
  const [pendingOrders, setPendingOrders] = useState(0);


  const navigate = useNavigate();

  // Load profile from localStorage
  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      setAdminProfile(JSON.parse(storedAdmin));
    }
  }, []);

  useEffect(() => {
    // Fetch daily order stats
    fetch("http://localhost:5000/api/dashboard/daily-orders")
      .then(res => res.json())
      .then(data => setOrderStats(data))
      .catch(err => console.error("Error fetching order stats:", err));

    // Fetch dashboard stats
    fetch("http://localhost:5000/api/dashboard/stats")
      .then(res => res.json())
      .then(data => setPendingOrders(data.pendingOrders))
      .catch(err => console.error("Error fetching dashboard stats:", err));

    // Fetch top medicines
    fetch("http://localhost:5000/api/dashboard/top-medicines")
      .then(res => res.json())
      .then(data => setTopMedicines(data))
      .catch(err => console.error("Error fetching top medicines:", err));

    // Fetch medicine categories
    fetch("http://localhost:5000/api/dashboard/medicine-categories")
      .then(res => res.json())
      .then(data => setMedicineCategories(data))
      .catch(err => console.error("Error fetching medicine categories:", err));
  }, []);


  // Show/Hide Modals
  const showModal = (modalName) => setActiveModal(modalName);
  const hideModal = () => setActiveModal(null);

  // Save profile changes
  const saveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem("admin", JSON.stringify(adminProfile));
    alert("Profile updated successfully!");
    hideModal();
  };

  const handleChange = (e) => {
    setAdminProfile({ ...adminProfile, [e.target.name]: e.target.value });
  };

  // Confirm delete
  const confirmDelete = () => {
    return window.confirm("Are you sure you want to delete this medicine?");
  };

  return (
    <div className="pharma-admin-body">
      {/* Sidebar */}
      <div className="pharma-admin-sidebar">
        <h2>PharmaPulse</h2>
        <ul>
          <li>
            <i className="fas fa-chart-line"></i> Dashboard
          </li>
          <li onClick={() => showModal("profile")}>
            <i className="fas fa-user"></i> Profile
          </li>
          <li onClick={() => showModal("add")}>
            <i className="fas fa-plus-circle"></i> Add Medicine
          </li>
          <li onClick={() => showModal("update")}>
            <i className="fas fa-edit"></i> Update Medicine
          </li>
          <li onClick={() => showModal("delete")}>
            <i className="fas fa-trash-alt"></i> Delete Medicine
          </li>
          <li onClick={() => navigate("/request")}>
            <i className="fas fa-box"></i> Recent Orders
          </li>
          <li
            onClick={() => {
              localStorage.removeItem("admin");
              navigate("/admin-login");
            }}
          >
            <i className="fas fa-sign-out-alt"></i> Sign Out
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="pharma-admin-main">
        <div className="pharma-admin-title">
          Welcome, {adminProfile.name.split(" ")[0]}!
        </div>

        {/* Top Row - Pending Orders */}
        <div style={{ marginBottom: "30px" }}>
          <div className="stats-card" style={{ padding: "20px", backgroundColor: "#fff3cd", border: "1px solid #ffeaa7", borderRadius: "10px", textAlign: "center", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h2 style={{ color: "#856404", margin: "0", fontSize: "24px" }}>⏳ Pending Orders: {pendingOrders}</h2>
          </div>
        </div>

        {/* Middle Row - Line Chart and Bar Chart */}
        <div style={{ display: "flex", gap: "30px", marginBottom: "30px" }}>
          <div style={{ flex: "1", backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginTop: "0", color: "#333", textAlign: "center" }}>📈 Daily Orders Trend</h3>
            <div style={{ height: "300px" }}>
              <ResponsiveContainer>
                <LineChart data={orderStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="_id" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="totalOrders" stroke="#007bff" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ flex: "1", backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ marginTop: "0", color: "#333", textAlign: "center" }}>🏆 Top Selling Medicines</h3>
            <div style={{ height: "300px" }}>
              <ResponsiveContainer>
                <BarChart data={topMedicines}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" fill="#28a745" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Row - Pie Chart */}
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginTop: "0", color: "#333", textAlign: "center" }}>🥧 Medicine Categories Distribution</h3>
          <div style={{ height: "400px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={medicineCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {medicineCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>


      {/* Overlay */}
      {activeModal && (
        <div className="pharma-admin-overlay" onClick={hideModal}></div>
      )}

      {/* Profile Modal */}
      {activeModal === "profile" && (
        <div className="pharma-admin-modal">
          <span className="pharma-close-btn" onClick={hideModal}>
            &times;
          </span>
          <h3>Admin Profile</h3>
          <form onSubmit={saveProfile}>
                <input
                  type="text"
                  name="name"
                  value={adminProfile.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={adminProfile.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                />
                <input
                  type="text"
                  name="phone"
                  value={adminProfile.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                />
                <textarea
                  name="address"
                  rows="3"
                  value={adminProfile.address}
                  onChange={handleChange}
                  placeholder="Address"
                  required
                ></textarea>
                <div style={{ textAlign: "right", marginTop: "10px" }}>
                  <button type="submit">Save</button>
                </div>
              </form>
            </div>
          )}

          {/* Add Medicine Modal */}
          {activeModal === "add" && (
            <div className="pharma-admin-modal">
              <span className="pharma-close-btn" onClick={hideModal}>
                &times;
              </span>
              <h3>Add Medicine</h3>
                <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const data = Object.fromEntries(formData.entries());

                  try {
                    const response = await fetch("http://localhost:5000/api/addMedicine", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(data),
                    });

                    const result = await response.json();
                    alert(result.message);
                    e.target.reset();
                    hideModal();
                  } catch (error) {
                    console.error("Error adding medicine:", error);
                    alert("Server error while adding medicine");
                  }
                }}
              >
                <input name="medicineId" type="number" placeholder="Medicine ID" required />
                <input name="drugName" type="text" placeholder="Drug Name" required />
                <input name="drugClass" type="text" placeholder="Drug Class" required />
                <textarea name="sideEffects" placeholder="Side Effects" rows="2"></textarea>
                <textarea name="usedFor" placeholder="Used For" rows="3"></textarea>
                <select name="dosageForm" required defaultValue="">
                  <option value="" disabled>
                    Select Dosage Form
                  </option>
                  <option value="Tablet">Tablet</option>
                  <option value="Capsule">Capsule</option>
                  <option value="Syrup">Syrup</option>
                  <option value="Injection">Injection</option>
                  <option value="Ointment">Ointment</option>
                </select>
                <input name="dose" type="text" placeholder="Dose (e.g., 500mg)" required />
                <input name="price" type="number" placeholder="Price (₹)" required />
                <button type="submit">Add</button>
         </form>

        </div>
      )}

      {/* Update Medicine Modal */}
{activeModal === "update" && (
  <div className="pharma-admin-modal">
    <span className="pharma-close-btn" onClick={hideModal}>
      &times;
    </span>
    <h3>Update Medicine</h3>

    <form
      onSubmit={async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
  `http://localhost:5000/api/medicine/update/${medicineId}`,
  {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ field: updateField, value: updateValue }),
  }
);


    const data = await response.json();
    if (response.ok) {
      alert("✅ Medicine updated successfully!");
      setMedicineId("");
      setUpdateField("");
      setUpdateValue("");
      hideModal();
    } else {
      alert("❌ " + data.message);
    }
  } catch (error) {
    console.error("Error updating medicine:", error);
    alert("⚠️ Server error occurred!");
  }
}}
 
      
    >
      <input
        type="text"
        placeholder="Medicine ID"
        value={medicineId}
        onChange={(e) => setMedicineId(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Updated Field (e.g. price, dose)"
        value={updateField}
        onChange={(e) => setUpdateField(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="New Value"
        value={updateValue}
        onChange={(e) => setUpdateValue(e.target.value)}
        required
      />

      <button type="submit">Update</button>
    </form>
  </div>
)}

      {/* Delete Medicine Modal */}
{activeModal === "delete" && (
  <div className="pharma-admin-modal">
    <span className="pharma-close-btn" onClick={hideModal}>
      &times;
    </span>
    <h3>Delete Medicine</h3>
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const medicineId = e.target.medicineId.value;

        if (!window.confirm(`Are you sure you want to delete Medicine ID: ${medicineId}?`)) {
          return;
        }

        try {
          const response = await fetch(`http://localhost:5000/api/medicine/delete/${medicineId}`, {
            method: "DELETE",
          });

          const data = await response.json();

          if (response.ok) {
            alert(`✅ ${data.message}`);
            hideModal();
          } else {
            alert(`❌ ${data.message}`);
          }
        } catch (error) {
          console.error("Error deleting medicine:", error);
          alert("⚠️ Server error while deleting medicine!");
        }
      }}
    >
      <input
        type="text"
        name="medicineId"
        placeholder="Medicine ID"
        required
      />
      <button type="submit" className="pharma-delete-btn">
        Delete
      </button>
    </form>
  </div>
)}

    </div>
  );
};

export default AdminDashboard;
