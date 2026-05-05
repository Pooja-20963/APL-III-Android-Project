
// //Registration code
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/Registration.css";
// import pharmaLogo from "../assets/pharma_logo.webp"; // Make sure this image exists

// const PharmaRegisterPage = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     mobile: "",
//     address: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const { name, email, password, confirmPassword, mobile, address } =
//       formData;

//     if (!name || !email || !password || !confirmPassword || !mobile || !address) {
//       alert("Please fill all fields!");
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     // Simulated registration success
//     alert("Registration successful! ");
//     navigate("/user-dashboard");
//   };

//   return (
//   <div className="pharma-register-page">  {/* new wrapper */}
//     <div className="pharma-register-container">
//       <div className="pharma-register-logo-box">
//         <img src={pharmaLogo} alt="PharmaPulse Logo" />
//       </div>

//       <div className="pharma-register-form-box">
//         <h2>Create Account</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="pharma-register-group">
//             <label htmlFor="name">Full Name</label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="pharma-register-group">
//             <label htmlFor="email">Email Address</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="pharma-register-group">
//             <label htmlFor="password">Password</label>
//             <input
//               type={showPassword ? "text" : "password"}
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//             <i
//               className={`fa-solid ${
//                 showPassword ? "fa-eye-slash" : "fa-eye"
//               } pharma-register-toggle`}
//               onClick={() => setShowPassword(!showPassword)}
//             ></i>
//           </div>

//           <div className="pharma-register-group">
//             <label htmlFor="confirmPassword">Confirm Password</label>
//             <input
//               type={showConfirm ? "text" : "password"}
//               id="confirmPassword"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//             />
//             <i
//               className={`fa-solid ${
//                 showConfirm ? "fa-eye-slash" : "fa-eye"
//               } pharma-register-toggle`}
//               onClick={() => setShowConfirm(!showConfirm)}
//             ></i>
//           </div>

//           <div className="pharma-register-group">
//             <label htmlFor="mobile">Mobile Number</label>
//             <input
//               type="tel"
//               id="mobile"
//               name="mobile"
//               value={formData.mobile}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="pharma-register-group">
//             <label htmlFor="address">Address</label>
//             <textarea
//               id="address"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               required
//             ></textarea>
//           </div>

//           <button type="submit">Register</button>
//           <p className="pharma-register-login-link">
//             Already have an account?{" "}
//             <span onClick={() => navigate("/user-login")}>Login here</span>
//           </p>
//         </form>
//       </div>
//     </div>
//   </div>
// );

// };

// export default PharmaRegisterPage;


// UserLogin code 
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/UserLogin.css";
// import logo from "../assets/pharma_logo.webp"; // adjust path if needed
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

// function UserLogin() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // No backend, just navigation
//     alert("Login successful!");
//     navigate("/user-dashboard");
//   };

//   return (
//     <div className="userlogin-body">
//       <div className="userlogin-container">
//         <div className="userlogin-logo">
//           <img src={logo} alt="PharmaPulse Logo" />
//         </div>
//         <h2>User Login</h2>

//         <form onSubmit={handleLogin}>
//           <div className="userlogin-form-group">
//             <input
//               type="text"
//               className="userlogin-input-box"
//               placeholder="Username"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="userlogin-form-group">
//             <input
//               type={showPassword ? "text" : "password"}
//               className="userlogin-input-box"
//               id="userlogin-password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <FontAwesomeIcon
//               icon={showPassword ? faEyeSlash : faEye}
//               className="userlogin-toggle-password"
//               onClick={() => setShowPassword(!showPassword)}
//             />
//           </div>

//           <button type="submit" className="userlogin-btn">
//             Login
//           </button>
//         </form>

//         <p className="userlogin-register-link">
//           Don't have an account?{" "}
//           <span
//             onClick={() => navigate("/registration")}
//             className="userlogin-link"
//           >
//             Register here
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default UserLogin;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import "../styles/AdminDashboard.css";

// const AdminDashboard = () => {
//   const [activeModal, setActiveModal] = useState(null);
//   const navigate = useNavigate();

//   const showModal = (modalName) => setActiveModal(modalName);
//   const hideModal = () => setActiveModal(null);

//   const confirmDelete = () => {
//     return window.confirm("Are you sure you want to delete this medicine?");
//   };

//   const saveProfile = (e) => {
//     e.preventDefault();
//     alert("Profile saved successfully!");
//   };

//   return (
//     <div className="pharma-admin-body">
//       {/* Sidebar */}
//       <div className="pharma-admin-sidebar">
//         <h2>PharmaPulse</h2>
//         <ul>
//           <li>
//             <i className="fas fa-chart-line"></i> Dashboard
//           </li>
//           <li onClick={() => showModal("profile")}>
//             <i className="fas fa-user"></i> Profile
//           </li>
//           <li onClick={() => showModal("add")}>
//             <i className="fas fa-plus-circle"></i> Add Medicine
//           </li>
//           <li onClick={() => showModal("update")}>
//             <i className="fas fa-edit"></i> Update Medicine
//           </li>
//           <li onClick={() => showModal("delete")}>
//             <i className="fas fa-trash-alt"></i> Delete Medicine
//           </li>
//           <li onClick={() => navigate("/request")}>
//             <i className="fas fa-box"></i> Recent Orders
//           </li>
//           <li>
//             <i className="fas fa-sign-out-alt"></i> Sign Out
//           </li>
//         </ul>
//       </div>

//       {/* Main Content */}
//       <div className="pharma-admin-main">
//         <div className="pharma-admin-title">Admin Dashboard</div>
//       </div>

//       {/* Overlay */}
//       {activeModal && (
//         <div className="pharma-admin-overlay" onClick={hideModal}></div>
//       )}

//       {/* Profile Modal */}
//       {activeModal === "profile" && (
//         <div className="pharma-admin-modal">
//           <span className="pharma-close-btn" onClick={hideModal}>
//             &times;
//           </span>
//           <h3>Profile</h3>
//           <form onSubmit={saveProfile}>
//             <input type="text" placeholder="Title (e.g., Mr., Dr.)" />
//             <input type="text" placeholder="Full Name" />
//             <input type="email" placeholder="Email" />
//             <input type="password" placeholder="Password" />
//             <input type="text" placeholder="Phone Number" />
//             <textarea rows="3" placeholder="Address"></textarea>
//             <div style={{ textAlign: "right", marginTop: "10px" }}>
//               <button type="submit">Save</button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Add Medicine Modal */}
//       {activeModal === "add" && (
//         <div className="pharma-admin-modal">
//           <span className="pharma-close-btn" onClick={hideModal}>
//             &times;
//           </span>
//           <h3>Add Medicine</h3>
//           <form>
//             <input type="number" placeholder="Medicine ID" required />
//             <input type="text" placeholder="Drug Name" required />
//             <input type="text" placeholder="Drug Class" required />
//             <textarea placeholder="Side Effects" rows="2" required></textarea>
//             <textarea placeholder="Used For" rows="3" required></textarea>
//             <select required>
//               <option value="" disabled selected>
//                 Select Dosage Form
//               </option>
//               <option value="Tablet">Tablet</option>
//               <option value="Capsule">Capsule</option>
//               <option value="Syrup">Syrup</option>
//               <option value="Injection">Injection</option>
//               <option value="Ointment">Ointment</option>
//             </select>
//             <input type="text" placeholder="Dose (e.g., 500mg)" required />
//             <input type="number" placeholder="Price (₹)" required />
//             <button type="submit">Add</button>
//           </form>
//         </div>
//       )}

//       {/* Update Medicine Modal */}
//       {activeModal === "update" && (
//         <div className="pharma-admin-modal">
//           <span className="pharma-close-btn" onClick={hideModal}>
//             &times;
//           </span>
//           <h3>Update Medicine</h3>
//           <form>
//             <input type="text" placeholder="Medicine ID" required />
//             <input type="text" placeholder="Updated Field" required />
//             <input type="text" placeholder="New Value" required />
//             <button type="submit">Update</button>
//           </form>
//         </div>
//       )}

//       {/* Delete Medicine Modal */}
//       {activeModal === "delete" && (
//         <div className="pharma-admin-modal">
//           <span className="pharma-close-btn" onClick={hideModal}>
//             &times;
//           </span>
//           <h3>Delete Medicine</h3>
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               if (confirmDelete()) hideModal();
//             }}
//           >
//             <input type="text" placeholder="Medicine ID" required />
//             <button type="submit" className="pharma-delete-btn">
//               Delete
//             </button>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import "../styles/AdminDashboard.css";

// const AdminDashboard = () => {
//   const [activeModal, setActiveModal] = useState(null);
//   const [adminProfile, setAdminProfile] = useState({
//     name: "Admin",
//     email: "admin@pharmapulse.com",
//     phone: "9876543210",
//     address: "Head Office, Pune, Maharashtra",
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedAdmin = localStorage.getItem("admin");
//     if (storedAdmin) {
//       setAdminProfile(JSON.parse(storedAdmin));
//     }
//   }, []);

//   const showModal = (modalName) => setActiveModal(modalName);
//   const hideModal = () => setActiveModal(null);

//   const saveProfile = (e) => {
//     e.preventDefault();
//     alert("Profile updated successfully!");
//     localStorage.setItem("admin", JSON.stringify(adminProfile)); // save updated info
//     hideModal();
//   };

//   const handleChange = (e) => {
//     setAdminProfile({ ...adminProfile, [e.target.name]: e.target.value });
//   };

//   const confirmDelete = () => {
//     return window.confirm("Are you sure you want to delete this medicine?");
//   };

//   return (
//     <div className="pharma-admin-body">
//       {/* Sidebar */}
//       <div className="pharma-admin-sidebar">
//         <h2>PharmaPulse</h2>
//         <ul>
//           <li>
//             <i className="fas fa-chart-line"></i> Dashboard
//           </li>
//           <li onClick={() => showModal("profile")}>
//             <i className="fas fa-user"></i> Profile
//           </li>
//           <li onClick={() => showModal("add")}>
//             <i className="fas fa-plus-circle"></i> Add Medicine
//           </li>
//           <li onClick={() => showModal("update")}>
//             <i className="fas fa-edit"></i> Update Medicine
//           </li>
//           <li onClick={() => showModal("delete")}>
//             <i className="fas fa-trash-alt"></i> Delete Medicine
//           </li>
//           <li onClick={() => navigate("/request")}>
//             <i className="fas fa-box"></i> Recent Orders
//           </li>
//           <li
//             onClick={() => {
//               localStorage.removeItem("admin");
//               navigate("/admin-login");
//             }}
//           >
//             <i className="fas fa-sign-out-alt"></i> Sign Out
//           </li>
//         </ul>
//       </div>

//       {/* Main Content */}
//       <div className="pharma-admin-main">
//         <div className="pharma-admin-title">
//           Welcome, {adminProfile.name.split(" ")[0]}!
//         </div>
//       </div>

//       {/* Overlay */}
//       {activeModal && (
//         <div className="pharma-admin-overlay" onClick={hideModal}></div>
//       )}

//       {/* Profile Modal */}
//       {activeModal === "profile" && (
//         <div className="pharma-admin-modal">
//           <span className="pharma-close-btn" onClick={hideModal}>
//             &times;
//           </span>
//           <h3>Admin Profile</h3>
//           <form onSubmit={saveProfile}>
//             <input
//               type="text"
//               name="name"
//               value={adminProfile.name}
//               onChange={handleChange}
//               placeholder="Full Name"
//               required
//             />
//             <input
//               type="email"
//               name="email"
//               value={adminProfile.email}
//               onChange={handleChange}
//               placeholder="Email"
//               required
//             />
//             <input
//               type="text"
//               name="phone"
//               value={adminProfile.phone}
//               onChange={handleChange}
//               placeholder="Phone Number"
//               required
//             />
//             <textarea
//               name="address"
//               rows="3"
//               value={adminProfile.address}
//               onChange={handleChange}
//               placeholder="Address"
//               required
//             ></textarea>
//             <div style={{ textAlign: "right", marginTop: "10px" }}>
//               <button type="submit">Save</button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Add / Update / Delete Modals remain unchanged */}
      
//     </div>
//   );
// };

// export default AdminDashboard;


