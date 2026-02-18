import { Slide } from "react-slideshow-image";
import { useEffect, useRef, useState } from "react";
import "./App.css";
import Header from "./header";
import Notification from "./notification";
import Offer from "./offer";
import Slideshow from "./slide";
import Collection from "./collection";
import Login from "./login";
function App() {
  const offerRef = useRef(null);
  const [isRight, setIsRight] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  useEffect(() => {
    console.log("IN");
    const onHandleClickOutside = (event) => {
      if (offerRef.current && !offerRef.current.contains(event.target)) {
        // console.log("Open");
        setIsRight(false);
        // console.log("Close");
      } else {
        console.log("Out");
      }
    };

    document.addEventListener("mousedown", onHandleClickOutside, true);
    return () => {
      document.removeEventListener("mousedown", onHandleClickOutside, true);
    };
  }, []);
  return (
    <div className="App">
      <Header isLogin={isLogin} setIsLogin={setIsLogin} />
      {isLogin ? (
        <>
          <Login isLogin={isLogin} setIsLogin={setIsLogin} />
        </>
      ) : (
        <>
          <Slideshow />
          <div className="notifyButton">
            <Notification />
          </div>
          <div ref={offerRef}>
            <Offer isRight={isRight} setIsRight={setIsRight} />
          </div>
          <Collection />
        </>
      )}
    </div>
  );
}

export default App;
