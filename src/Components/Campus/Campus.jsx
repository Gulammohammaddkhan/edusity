import React from "react";
import "./Campus.css";
import campus1 from "../../assets/Images/CampusImage1.png";
import campus2 from "../../assets/Images/CampusImage2.png";
import campus3 from "../../assets/Images/CampusImage3.png";
import campus4 from "../../assets/Images/CampusImage4.png";
import { FaArrowRightLong } from "react-icons/fa6";

function Campus() {
  return (
    <div className="campus">
      <div className="gallery">
        <img src={campus1} alt="" />
        <img src={campus2} alt="" />
        <img src={campus4} alt="" />
        <img src={campus3} alt="" />
      </div>
      <button className="btn dark-btn">
        See more here <FaArrowRightLong size={"20px"} />
      </button>
    </div>
  );
}

export default Campus;
