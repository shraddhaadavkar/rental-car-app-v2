import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div>
        <span>Rental Car Web Application</span> &nbsp;|&nbsp; MCA Minor Project &copy; {new Date().getFullYear()}
      </div>
      <div>Built with React, Node.js, and MongoDB</div>
    </footer>
  );
};

export default Footer;
