import { useEffect, useRef, useState } from "react";
import OfferLogo from "./Image/Offer.png";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa6";
import "./offer.css";
function Offer({ setIsRight, isRight }) {
  //const [isRight, setIsRight] = useState(false);

  const toggleButton = () => {
    setIsRight(!isRight);
  };

  return (
    <div className="mainDiv">
      <div className="commonDiv">
        <div className={`buttonDiv ${isRight ? "moved" : ""}`}>
          <button onClick={toggleButton}>
            {isRight ? <FaCaretRight size="30" /> : <FaCaretLeft size="30" />}
          </button>
          <p className="verticalParah">
            <b>UPTO 300 OFF</b>
          </p>
        </div>
        {isRight && (
          <div className={`offerDiv ${isRight ? "show" : ""}`}>
            <div className="flexDiv">
              <div>
                <p style={{ fontSize: "10px", textAlign: "left" }}>
                  Avail Upto
                </p>
                <p
                  style={{
                    fontSize: "50px",
                    textAlign: "left",
                    marginTop: 0,
                    paddingTop: 0,
                  }}
                >
                  <b>200 OFF</b>
                </p>
              </div>
              <img
                src={OfferLogo}
                alt="Offer Logo"
                width="100px"
                height="100px"
                style={{ marginLeft: "75px" }}
              />
            </div>
            <div className="flexDiv">
              <div>
                <p>
                  {" "}
                  <b>Coupon Code: 1030SAVE</b>
                </p>
                <p style={{ fontSize: "10px", textAlign: "left" }}>
                  Applicable on your first order{" "}
                </p>
              </div>
              <button
                style={{
                  width: "200px",
                  marginLeft: "30px",
                  padding: "2px 10 px",
                  backgroundColor: "#ff3f6c",
                }}
              >
                SIGN UP NOW
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Offer;
