import React from 'react';
import { images } from '../../constants';
import { SubHeading } from '../../components';
import './FindUs.css';

const FindUs = () => {
  return (
    <div className="app__findus app__bg section__padding" id="contact">
      <div className="app__wrapper_info">
        <SubHeading title="Contact" />
        <h1 className="headtext__cormorant">Find Us</h1>
        <div className="app__wrapper-content">
          <p className="p__opensans app__findus-address">Lane Ends Bungalow, Whatcroft Hall Lane, Rudheath, CW9 7SG</p>
          <p className="p__cormorant app__findus-hours-title">Opening Hours</p>
          <p className="p__opensans">Mon - Fri: 10:00 am - 02:00 am</p>
          <p className="p__opensans">Sat - Sun: 10:00 am - 03:00 am</p>
        </div>
        <button type="button" className="custom__button app__findus-button">Visit Us</button>
      </div>

      <div className="app__wrapper_img">
        <img src={images.findus} alt="find us" />
      </div>      
    </div>
  );
};

export default FindUs;
