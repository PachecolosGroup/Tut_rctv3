import React from "react";
import "./Testimonial.css";
import { FaDatabase } from "react-icons/fa";

function Testimonial() {
  return (
    <div className="testimonial">
      <div className="container">
        <div className="outline">
          <div className="content">
            <i>
              <FaDatabase />
              Stack Enterprise
            </i>
            <p className="body">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
              facilis deserunt, ullam itaque architecto nihil ipsa consectetur
              quae? Perferendis, veniam?
            </p>
            <div className="name">
              <p>
                <b>Lorem ipsum dolor sit amet consectetur.</b>
              </p>
              <p>
                <b>CEO, Stack</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
