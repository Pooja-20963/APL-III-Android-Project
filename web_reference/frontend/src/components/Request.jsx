// import React, { useState } from "react";
// import "../styles/Request.css";

// const AdminRequests = () => {
//   // Dummy data to simulate fetched orders
//   const [orders, setOrders] = useState([
//     {
//       id: 1,
//       full_name: "Aarav Sharma",
//       phone_number: "9876543210",
//       address: "Pune, Maharashtra",
//       medicine_name: "Paracetamol",
//       quantity: 2,
//       order_date: "2025-10-10",
//       status: "Pending",
//     },
//     {
//       id: 2,
//       full_name: "Riya Patel",
//       phone_number: "9998877665",
//       address: "Surat, Gujarat",
//       medicine_name: "Amoxicillin",
//       quantity: 1,
//       order_date: "2025-10-09",
//       status: "Accepted",
//     },
//   ]);

//   const [searchTerm, setSearchTerm] = useState("");

//   // Handle Accept / Deny actions
//   const handleAction = (id, action) => {
//     setOrders((prev) =>
//       prev.map((order) =>
//         order.id === id
//           ? { ...order, status: action === "accept" ? "Accepted" : "Denied" }
//           : order
//       )
//     );
//   };

//   // Filtered data
//   const filteredOrders = orders.filter((order) =>
//     Object.values(order).some((val) =>
//       String(val).toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   return (
//     <div className="adminreq-body">
//       <header className="adminreq-header">Medicine Orders</header>

//       <div className="adminreq-search-container">
//         <input
//           type="text"
//           placeholder="Search for requests..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       <div className="adminreq-table-container">
//         <table className="adminreq-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Full Name</th>
//               <th>Mobile</th>
//               <th>Address</th>
//               <th>Medicine Name</th>
//               <th>Quantity</th>
//               <th>Order Date</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredOrders.length > 0 ? (
//               filteredOrders.map((row) => (
//                 <tr key={row.id}>
//                   <td>{row.id}</td>
//                   <td>{row.full_name}</td>
//                   <td>{row.phone_number}</td>
//                   <td>{row.address}</td>
//                   <td>{row.medicine_name}</td>
//                   <td>{row.quantity}</td>
//                   <td>{row.order_date}</td>
//                   <td
//                     className={`adminreq-status adminreq-status-${row.status.toLowerCase()}`}
//                   >
//                     {row.status}
//                   </td>
//                   <td className="adminreq-action-buttons">
//                     {row.status === "Pending" ? (
//                       <>
//                         <button
//                           className="adminreq-accept-btn"
//                           onClick={() => handleAction(row.id, "accept")}
//                         >
//                           Accept
//                         </button>
//                         <button
//                           className="adminreq-deny-btn"
//                           onClick={() => handleAction(row.id, "deny")}
//                         >
//                           Deny
//                         </button>
//                       </>
//                     ) : (
//                       "-"
//                     )}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="9">No order requests found.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminRequests;


import React, { useEffect, useState } from "react";
import "../styles/Request.css";

const AdminRequests = () => {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all orders when the component loads
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/order");
        const data = await response.json();
        if (response.ok) {
          setOrders(data);
        } else {
          alert(data.message || "Failed to fetch orders");
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        alert("Server error while fetching orders!");
      }
    };

    fetchOrders();
  }, []);

  // Handle Accept / Deny
  const handleAction = async (id, action) => {
    try {
      const response = await fetch(`http://localhost:5000/api/order/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      const data = await response.json();

      if (response.ok) {
        setOrders((prev) =>
          prev.map((order) =>
            order._id === id ? { ...order, orderStatus: action === "accept" ? "Accepted" : "Denied" } : order
          )
        );
        alert(data.message);
      } else {
        alert(data.message || "Failed to update order");
      }
    } catch (error) {
      console.error("Error updating order:", error);
      alert("Server error while updating order!");
    }
  };

  // Filter orders by search
  const filteredOrders = orders.filter((order) =>
    Object.values(order).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="adminreq-body">
      <header className="adminreq-header">Medicine Orders</header>

      <div className="adminreq-search-container">
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="adminreq-table-container">
        <table className="adminreq-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Medicine</th>
              <th>Quantity</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <tr key={order._id}>
                  <td>{index + 1}</td>
                  <td>{order.userName}</td>
                  <td>{order.phone}</td>
                  <td>{order.address}</td>
                  <td>{order.medicineName}</td>
                  <td>{order.quantity}</td>
                  <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                  <td
                    className={`adminreq-status adminreq-status-${order.orderStatus.toLowerCase()}`}
                  >
                    {order.orderStatus}
                  </td>
                  <td className="adminreq-action-buttons">
                    {order.orderStatus === "Pending" ? (
                      <>
                        <button
                          className="adminreq-accept-btn"
                          onClick={() => handleAction(order._id, "accept")}
                        >
                          Accept
                        </button>
                        <button
                          className="adminreq-deny-btn"
                          onClick={() => handleAction(order._id, "deny")}
                        >
                          Deny
                        </button>
                      </>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminRequests;
