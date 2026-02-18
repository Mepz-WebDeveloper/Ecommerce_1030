import { useState } from "react";
import { FaRegBell } from "react-icons/fa6";
import "./notification.css";
import logo from "./Image/EcomerceIcon.png";
import OfferLogo from "./Image/Offer.png";
function Notification() {
  const [showNotification, setshowNotification] = useState(false);
  const handleNotification = () => {
    setshowNotification(!showNotification);
  };
  return (
    <div>
      {showNotification && (
        <div className="notificationChat">
          <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="50" cy="50" r="40" fill="blue" />
            <text
              x="50"
              y="55"
              text-anchor="middle"
              fill="white"
              font-size="12"
            >
              SVG
            </text>
          </svg>
          <div className="chatOne">
            <div>
              <img src={logo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>1 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={OfferLogo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>13 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={logo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>15 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={OfferLogo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>17 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={logo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>19 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={OfferLogo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>21 days ago</p>
            </div>
          </div>
          <div className="chatOne">
            <div>
              <img src={logo} alt="logo" height="50" width="30" />
            </div>
            <div className="chatAll">
              <p>Hey time running out fast</p>
              <p>23 days ago</p>
            </div>
          </div>
        </div>
      )}
      {showNotification && (
        <div
          style={{
            padding: "10px",
            backgroundColor: "whitesmoke",
            position: "fixed",
            zIndex: "999",
            bottom: "90px",
            color: "#fff ",
            right: "100px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          <button
            style={{
              width: "287px",
              backgroundColor: "red",
              padding: "10px",
              textAlign: "center",
              border: "none",
            }}
          >
            Subscribe to notification
          </button>
        </div>
      )}
      <button
        onClick={handleNotification}
        style={{
          backgroundColor: "red",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          position: "fixed",
          bottom: "40px", // Add explicit position
          right: "80px",
          zIndex: 1000, // Higher than chat
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <FaRegBell size="20" color="#fff" />
      </button>
    </div>
  );
}

export default Notification;
