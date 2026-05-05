import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/UserDashboard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUserCog,
  faPills,
  faShoppingCart,
  faSignOutAlt,
  faTablets,
  faShoppingBag,
  faUserEdit,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

const PharmaUserDashboard = () => {
  const navigate = useNavigate();
useEffect(() => {
  const user = localStorage.getItem("user");
  if (user) {
    const userData = JSON.parse(user);
    
    // Fetch user profile
    fetch(`http://localhost:5000/api/profile/${userData.email}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.name) {
          setProfile({
            name: data.name,
            email: data.email,
            phone: data.mobile,
            address: data.address,
          });
          
          // Fetch user orders
          fetch(`http://localhost:5000/api/user/user-orders/${data.name}`)
            .then((res) => res.json())
            .then((orders) => setUserOrders(orders))
            .catch((err) => console.error("Orders fetch error:", err));
        }
      })
      .catch((err) => console.error("Profile fetch error:", err));
  } else {
    navigate("/user-login");
  }
}, []);


  const [showModal, setShowModal] = useState(null);
  const [orderDate, setOrderDate] = useState("");
  const [userOrders, setUserOrders] = useState([]);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const today = new Date();
    const formatted = today.toISOString().split("T")[0];
    setOrderDate(`Order Date: ${formatted}`);
  }, []);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      `http://localhost:5000/api/profile/${profile.email}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profile.name,
          mobile: profile.phone,
          address: profile.address,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      alert("Profile updated successfully!");
      localStorage.setItem("user", JSON.stringify(data.user)); // ✅ update localStorage
      setShowModal(null);
    } else {
      alert(data.message || "Update failed!");
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    alert("Something went wrong!");
  }
};


  const handleOrderSubmit = async (e) => {
  e.preventDefault();

  const form = e.target;
  const orderData = {
    userName: form[0].value,
    phone: form[1].value,
    address: form[2].value,
    medicineName: form[3].value,
    quantity: form[4].value,
  };

  try {
    const response = await fetch("http://localhost:5000/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Order placed successfully!");
      setShowModal(null);
      form.reset();
    } else {
      alert(data.message || "Failed to place order");
    }
  } catch (error) {
    console.error("Error placing order:", error);
    alert("Something went wrong!");
  }
};


  return (
    <div className="pharma-user-container">
      <div className="pharma-user-sidebar">
        <h2>PharmaPulse</h2>
        <ul>
          <li>
            <FontAwesomeIcon icon={faHome} /> Dashboard
          </li>
          <li onClick={() => setShowModal("profile")}>
            <FontAwesomeIcon icon={faUserCog} /> Profile
          </li>
          <li onClick={() => navigate("/medicine-view")}>
            <FontAwesomeIcon icon={faPills} /> View Medicines
          </li>
          <li onClick={() => setShowModal("order")}>
            <FontAwesomeIcon icon={faShoppingCart} /> Order Medicine
          </li>
          <li onClick={() => {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            navigate("/user-login");
          }}>
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </li>
        </ul>
      </div>

      <div className="pharma-user-main">
        <h1>Welcome, {profile.name?.split(" ")[0] || "User"}!</h1>

        <div className="pharma-user-cards">
          <div
            className="pharma-user-card"
            onClick={() => navigate("/medicine-view")}
          >
            <FontAwesomeIcon icon={faTablets} />
            <h3>View Medicines</h3>
            <p>Check available medicine details</p>
          </div>

          <div
            className="pharma-user-card"
            onClick={() => setShowModal("order")}
          >
            <FontAwesomeIcon icon={faShoppingBag} />
            <h3>Order Medicine</h3>
            <p>Place new medicine orders</p>
          </div>

          <div
            className="pharma-user-card"
            onClick={() => setShowModal("profile")}
          >
            <FontAwesomeIcon icon={faUserEdit} />
            <h3>Update Profile</h3>
            <p>Modify your personal info</p>
          </div>
        </div>

        {/* Order History Section Below Cards */}
        <div style={{ marginTop: "30px", backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginTop: "0", color: "#333", textAlign: "center" }}>📋 My Recent Orders</h3>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {userOrders.length > 0 ? (
              userOrders.map((order, index) => (
                <div key={index} style={{ 
                  padding: "15px", 
                  marginBottom: "10px", 
                  backgroundColor: "#f8f9fa", 
                  borderRadius: "8px",
                  borderLeft: `4px solid ${order.orderStatus === 'Pending' ? '#ffc107' : order.orderStatus === 'Accepted' ? '#28a745' : '#dc3545'}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h4 style={{ margin: "0 0 5px 0", color: "#333" }}>{order.medicineName}</h4>
                    <span style={{ 
                      padding: "4px 8px", 
                      borderRadius: "12px", 
                      fontSize: "12px", 
                      backgroundColor: order.orderStatus === 'Pending' ? '#fff3cd' : order.orderStatus === 'Accepted' ? '#d4edda' : '#f8d7da',
                      color: order.orderStatus === 'Pending' ? '#856404' : order.orderStatus === 'Accepted' ? '#155724' : '#721c24'
                    }}>
                      {order.orderStatus}
                    </span>
                  </div>
                  <p style={{ margin: "5px 0", color: "#666" }}>Quantity: {order.quantity}</p>
                  <p style={{ margin: "0", fontSize: "12px", color: "#999" }}>
                    {new Date(order.orderDate).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", color: "#666", padding: "40px 20px" }}>
                <FontAwesomeIcon icon={faShoppingCart} size="3x" style={{ color: "#ddd", marginBottom: "15px" }} />
                <p>No orders yet</p>
                <p style={{ fontSize: "14px" }}>Start by ordering some medicines!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PROFILE MODAL */}
      {showModal === "profile" && (
        <div className="pharma-user-modal active">
          <span
            className="pharma-user-close-btn"
            onClick={() => setShowModal(null)}
          >
            <FontAwesomeIcon icon={faTimes} />
          </span>
          <h3>Profile</h3>
          <form onSubmit={handleSaveProfile}>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Full Name"
              required
            />
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Email"
              required
            />
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              placeholder="Phone Number"
              required
            />
            <textarea
              name="address"
              rows="3"
              value={profile.address}
              onChange={handleProfileChange}
              placeholder="Address"
              required
            ></textarea>
            <div className="pharma-user-modal-actions">
              <button type="submit">Save</button>
            </div>
          </form>
        </div>
      )}

      {/* ORDER MEDICINE MODAL */}
      {showModal === "order" && (
        <div className="pharma-user-modal active">
          <span
            className="pharma-user-close-btn"
            onClick={() => setShowModal(null)}
          >
            <FontAwesomeIcon icon={faTimes} />
          </span>
          <h3>Order Medicine</h3>
          <form onSubmit={handleOrderSubmit}>
            <input 
              type="text" 
              placeholder="Full Name" 
              defaultValue={profile.name}
              required 
            />
            <input 
              type="text" 
              placeholder="Phone Number" 
              defaultValue={profile.phone}
              required 
            />
            <textarea 
              placeholder="Address" 
              rows="3" 
              defaultValue={profile.address}
              required
            ></textarea>
            <input type="text" placeholder="Medicine Name" required />
            <input type="number" placeholder="Quantity" min="1" required />
            <input type="text" value={orderDate} readOnly />
            <div className="pharma-user-modal-actions">
              <button type="submit">Request</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PharmaUserDashboard;

