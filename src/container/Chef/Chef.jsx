import React from 'react';
import { SubHeading } from '../../components';
import images from '../../constants/images';

import './Chef.css';

const Chef = () => (
  <div className="app__chef app__bg app__wrapper section__padding" id="chef">
    <div className="app__chef-image">
      <img src={images.chef} alt="chef" />
    </div>

    <div className="app__chef-content">
      <SubHeading title="Chef's Word" />
      <h1 className="headtext__cormorant">What We Believe In</h1>

      <div className="app__chef-quote">
        <img src={images.quote} alt="quote" />
        <p className="p__opensans">Lorem ipsum dolor sit amet, consectetur adipiscing elit auctor sit .</p>
      </div>

      <p className="p__opensans">auctor sit iaculis in arcu. Vulputate nulla lobortis mauris eget sit. Nulla scelerisque scelerisque congue ac consequat, aliquam molestie lectus eu. Congue iaculis integer curabitur semper sit nunc.</p>

      <div className="app__chef-sign">
        <p>Kevin Luo</p>
        <p className="p__opensans">Chef and Founder</p>
        <img src={images.sign} alt="signature" />
      </div>
    </div>
  </div>
);

export default Chef;
