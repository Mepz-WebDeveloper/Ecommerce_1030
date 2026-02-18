import React from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import img1 from "./Image/Image_1.jpg";
import img2 from "./Image/Image_2.jpg";
import img3 from "./Image/Image_3.jpg";
import img4 from "./Image/Image_4.jpg";
const slideImages = [
  {
    url: img1,
    caption: "SHOP NOW",
  },
  {
    url: img2,
    caption: "SHOP NOW",
  },
  {
    url: img3,
    caption: "SHOP NOW",
  },
  {
    url: img4,
    caption: "SHOP NOW",
  },
];
const Slideshow = () => {
  return (
    <div className="slide-container">
      <Slide
        autoplay={true}
        autoplayDuration={5000}
        duration={5000}
        transitionDuration={500}
        infinite={true}
        arrows={false}
        indicators={true}
      >
        {slideImages.map((slideImage, index) => (
          <div className="each-slide" key={index}>
            <div
              style={{
                backgroundImage: `url(${slideImage.url})`,
                height: "400px",
                backgroundSize: "cover",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "90vw",
              }}
            >
              <span
                style={{
                  padding: "20px",
                  background: "transparent",
                  color: "#000000",
                  boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                }}
              >
                {slideImage.caption}
              </span>
            </div>
          </div>
        ))}
      </Slide>
    </div>
  );
};
export default Slideshow;
