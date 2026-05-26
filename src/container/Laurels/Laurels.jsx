import React from 'react';
import { data, images } from '../../constants';

import './Laurels.css';
import { SubHeading } from '../../components';

const Laurels = () => (
  <div className="app__laurels app__bg section__padding" id="awards">
    <div className="app__laurels-content">
      <div className="app__wrapper-info">
        <SubHeading title="Awards & recognition" />
        <h1 className="headtext__cormorant">Our Laurels</h1>
        <p className="p__opensans" style={{ margin: '2rem 0' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit auctor sit .</p>
        <button type="button" className="custom__button">View More</button>
      </div>

      <div className="app__laurels-awards">
        {data.awards.map((award) => (
          <div key={award.title} className="app__laurels-award">
            <img src={award.imgUrl} alt="award" />
            <div className="app__laurels-award-content">
              <p className="p__cormorant">{award.title}</p>
              <p className="p__opensans">{award.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="app__laurels-image">
      <img src={images.laurels} alt="laurels" className="app__laurels-image-main" />
      <img src={images.G} alt="decorative letter" className="app__laurels-image-overlay" />
    </div>
  </div>
);

export default Laurels;
