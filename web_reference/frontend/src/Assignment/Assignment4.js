import React from "react";

function Resume() {
    return ( <
        div style = {
            {
                fontFamily: "Arial, sans-serif",
                background: "#f4f9ff", // page background
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "0",
                minHeight: "100vh",
            }
        } >
        <
        div style = {
            {
                backgroundColor: "#6fc3e7ff", // soft blue tint instead of white
                padding: "40px 50px",
                borderRadius: "10px",
                width: "85%", // better width
                maxWidth: "950px", // larger card for balance
                minHeight: "90vh", // fills most of screen
                boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between", // avoids bottom empty gap
            }
        } >
        <
        div > { /* Header */ } <
        h1 style = {
            {
                textAlign: "center",
                marginBottom: "10px",
                color: "#0073e6",
            }
        } >
        Pooja Patil <
        /h1>

        <
        p style = {
            { textAlign: "center", marginBottom: "20px" } } >
        <
        b > Phone: < /b> 9130901515 <br / >
        <
        b > Email: < /b>{" "} <
        a href = "mailto:patilpooja6161@gmail.com"
        style = {
            { color: "#0073e6", textDecoration: "none" } } >
        patilpooja6161 @gmail.com <
        /a> <
        br / >
        <
        b > Location: < /b> Khupire, Kolhapur <
        /p>

        <
        hr / >

        { /* Education */ } <
        h2 style = {
            { color: "#333" } } > Education < /h2> <
        p >
        <
        b > Bachelor of Engineering in Computer Science < /b> (2022–2026) <br / >
        D.Y.Patil College of Engineering and Technology, Kolhapur <
        /p>

        <
        hr / >

        { /* Projects */ } <
        h2 style = {
            { color: "#333" } } > Projects < /h2> <
        ul >
        <
        li >
        <
        b > E - LearningHub < /b> – A platform where students can access study
        materials at one place. <
        br / >
        <
        b > Tech Stack: < /b> React, PHP, MySQL <
        /li> <
        li >
        <
        b > PharmaPulse < /b> – Medicine management system with user dashboard
        and admin panel. <
        br / >
        <
        b > Tech Stack: < /b> HTML, CSS, JavaScript, PHP, MySQL <
        /li> <
        /ul>

        <
        hr / >

        { /* Skills */ } <
        h2 style = {
            { color: "#333" } } > Skills < /h2> <
        p >
        <
        b > Languages: < /b> C, Java, Python, SQL, C++ <br / >
        <
        b > Framework: < /b> React.js <br / >
        <
        b > Web: < /b> HTML, CSS, PHP, JavaScript <br / >
        <
        b > Tools: < /b> Git, GitHub, VS Code <
        /p>

        <
        hr / >

        { /* Achievements */ } <
        h2 style = {
            { color: "#333" } } > Achievements < /h2> <
        ul >
        <
        li > Participated in Technotsav < /li> <
        li > Completed several web development projects < /li> <
        /ul> <
        /div> <
        /div> <
        /div>
    );
}

export default Resume;