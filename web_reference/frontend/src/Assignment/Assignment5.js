import React, { Component } from "react";
import "./App.css"; // External CSS

class RegistrationForm extends Component {
    render() {
        // Inline CSS for the submit button
        const buttonStyle = {
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "10px",
        };

        return ( <
            div > { /* Internal CSS */ } <
            style > { `
            .internal-form label {
              display: block;
              margin-bottom: 5px;
              font-weight: bold;
              color: #007bff;
            }
            .internal-form input {
              width: 100%;
              padding: 8px;
              margin-bottom: 12px;
              border-radius: 5px;
              border: 1px solid #ccc;
              font-family: Arial, sans-serif;
            }
          ` } <
            /style>

            <
            div className = "form-container internal-form" >
            <
            h2 > Register < /h2> <
            form >
            <
            label > Full Name < /label> <
            input type = "text"
            placeholder = "Enter your full name" / >

            <
            label > Email < /label> <
            input type = "email"
            placeholder = "Enter your email" / >

            <
            label > Password < /label> <
            input type = "password"
            placeholder = "Enter your password" / >

            <
            label > Confirm Password < /label> <
            input type = "password"
            placeholder = "Confirm your password" / >

            <
            button type = "submit"
            style = { buttonStyle } > Register < /button> < /
            form > <
            /div> < /
            div >
        );
    }
}

export default RegistrationForm;

// import React from "react";
// import styles from "./SimpleCard.module.css";

// const SimpleCard = () => {
//   return (
//     <div className={styles.card}>
//       <h2>Hello World</h2>
//       <p>This is a simple card using CSS Modules.</p>
//     </div>
//   );
// };

// export default SimpleCard;

// .card {
//     width: 250px;
//     margin: 50px auto;
//     padding: 20px;
//     background-color: #a0e7e5;
//     border-radius: 10px;
//     text-align: center;
//     font-family: Arial, sans-serif;
// }