import "./login.css";
import offer from "./Image/NewArrival.png";
import otps from "./Image/OtpImage.jpg";
import { useState, useRef, useEffect } from "react";

const Login = ({ isLogin, setIsLogin }) => {
  const [isChecked, setIschecked] = useState(true);
  const [isClicked, setIsClicked] = useState(true);
  const [mobile, setMobile] = useState("");
  const onHandleMobileChange = (e) => {
    setMobile(e.target.value);
    console.log(mobile);
  };

  //   otp start
  const [otp, setOtp] = useState(Array(4).fill(""));
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);

  useEffect(() => {
    // if ((isChecked = false)) {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
    // }
  }, [timer]);

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (isNaN(value) || value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    // Focus on the next input
    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1].focus();
    }

    // Remove from current input on backspace
    if (!value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    if (index === otp.length - 1) {
      const filledOtp = newOtp.join("");
      if (filledOtp.length === 4) {
        setIsLogin(!setIsLogin);
      }
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData("text");
    if (pastedData.length === 4) {
      setOtp(pastedData.split(""));
      inputRefs.current[3].focus();
    }
    e.preventDefault();
  };
  // otp end
  return (
    <>
      {isClicked ? (
        <div className="loginContainer">
          <div className="loginBox">
            <img src={offer} width="100%" height="23%" />
            <div className="loginContent">
              <h2>
                Login{" "}
                <span style={{ fontWeight: "small", fontSize: "15px" }}>
                  or
                </span>{" "}
                Signup
              </h2>
              <input
                style={{ width: "90%", padding: "10px" }}
                type="number"
                placeholder="+91 | Mobile Number*"
                min="1000000000"
                max="9999999999"
                maxLength="10"
                value={mobile}
                onChange={onHandleMobileChange}
                required
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "20px",
                }}
              >
                <input
                  type="checkbox"
                  name="checkbox"
                  onChange={() => setIschecked(!isChecked)}
                />
                <div
                  style={{
                    marginLeft: "17px",
                    fontSize: "13px",
                  }}
                >
                  <label>
                    By continuing, I agree to the <span>Terms of use</span> &{" "}
                    <span>privacy policy </span>
                    and I am above 18 year old.
                  </label>
                </div>
              </div>
              <button
                disabled={isChecked}
                style={{
                  width: "95%",
                  backgroundColor: "#999",
                  padding: "10px",
                  marginTop: "20px",
                  color: "#FFF",
                }}
                onClick={() => setIsClicked(!isClicked)}
              >
                <b>CONTINUE</b>
              </button>
              <p style={{ fontSize: "13px" }}>
                Having trouble logging in? <span>Get help</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="loginContainer">
          <div className="loginBox">
            <img height="150px" width="150px" src={otps} />
            <p>Verify with OTP</p>
            <p>Sent to {mobile}</p>
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onFocus={(e) => e.target.select()}
                    onPaste={handlePaste}
                    ref={(el) => (inputRefs.current[index] = el)}
                    style={{
                      width: "40px",
                      height: "40px",
                      margin: "0 5px",
                      fontSize: "18px",
                      textAlign: "center",
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                    }}
                    maxLength={1}
                  />
                ))}
              </div>
              <div style={{ marginTop: "20px" }}>
                <p>{timer > 0 ? `Time left: ${timer}s` : "Time expired"}</p>
                {timer === 0 && (
                  <button onClick={() => setTimer(30)}>Resend OTP</button>
                )}
              </div>
              <p style={{ fontSize: "13px" }}>
                Log in using <span>Password</span>
              </p>
              <p style={{ fontSize: "13px" }}>
                Having trouble logging in? <span>Get help</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
