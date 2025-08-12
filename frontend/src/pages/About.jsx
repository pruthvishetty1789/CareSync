import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  const wrapperStyle = {
    width: "100vw",
    padding: "60px 20px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #eeeeefff 0%, #bdbfeaff 100%)",
    minHeight: "calc(100vh - 140px)", // Adjust for navbar + footer height
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  };

  const containerStyle = {
    width: "100%",
    maxWidth: "900px",
    backgroundColor: "white",
    padding: "40px 50px",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#333",
    lineHeight: 1.7,
    userSelect: "none",
  };

  const headingStyle = {
    marginBottom: "28px",
    color: "#1a237e",
    fontSize: "2.75rem",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: "1px",
  };

  const subheadingStyle = {
    color: "#3949ab",
    fontSize: "1.5rem",
    marginTop: "30px",
    marginBottom: "18px",
    fontWeight: "600",
    borderBottom: "3px solid #3949ab",
    paddingBottom: "6px",
  };

  const paragraphStyle = {
    marginBottom: "20px",
    fontSize: "1.1rem",
    color: "#444",
  };

  const listStyle = {
    marginLeft: "24px",
    marginBottom: "20px",
    color: "#555",
    fontSize: "1.05rem",
  };

  const nestedListStyle = {
    marginLeft: "20px",
    marginTop: "8px",
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <Navbar />
      <div style={wrapperStyle}>
        <motion.div
          style={containerStyle}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <h1 style={headingStyle}>About CareSync</h1>
          <motion.p style={paragraphStyle} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
            At CareSync, we understand the frustration and inefficiency involved in
            the traditional process of diagnostic testing and report delivery.
            Patients usually have to visit diagnostic labs to collect test reports
            and then physically carry them to their doctors for review. This wastes
            valuable time and causes delays, especially for minor health issues
            that may not require an immediate visit.
          </motion.p>

          <h2 style={subheadingStyle}>Our Solution</h2>
          <motion.p style={paragraphStyle} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
            CareSync is a platform that connects labs, patients, and doctors in a seamless digital environment:
          </motion.p>
          <motion.ul style={listStyle} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>
            <li>Lab technicians upload test reports directly to the patient’s profile.</li>
            <li>Patients receive notifications when reports are available and can view them online.</li>
            <li>Doctors review reports on their dashboard and decide the next steps:</li>
            <ul style={nestedListStyle}>
              <li>If serious, request an in-person visit.</li>
              <li>If not urgent, send a prescription online through the system.</li>
            </ul>
          </motion.ul>

          <motion.p style={paragraphStyle} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7}}>
            This approach reduces unnecessary trips, saves time, and helps doctors
            respond faster, improving the overall healthcare experience.
          </motion.p>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default About;
