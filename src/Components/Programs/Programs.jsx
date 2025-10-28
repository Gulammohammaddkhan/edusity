import React from "react";
import "./Programs.css";
import program1 from "../../assets/Images/Program1.png";
import program2 from "../../assets/Images/Program2.png";
import program3 from "../../assets/Images/Program3.png";
import icon1 from "../../assets/Images/ProgramIcon1.png";
import icon2 from "../../assets/Images/ProgramIcon2.png";
import icon3 from "../../assets/Images/ProgramIcon3.png";

function Programs() {
  return (
    <div className="programs">
      <div className="program">
        <img src={program1} alt="" />
        <div className="caption">
          <img src={icon1} alt="" />
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className="program">
        <img src={program2} alt="" />
        <div className="caption">
          <img src={icon2} alt="" />
          <p>masters Degree</p>
        </div>
      </div>
      <div className="program">
        <img src={program3} alt="" />
        <div className="caption">
          <img src={icon3} alt="" />
          <p>Post Graduation</p>
        </div>
      </div>
    </div>
  );
}

export default Programs;
