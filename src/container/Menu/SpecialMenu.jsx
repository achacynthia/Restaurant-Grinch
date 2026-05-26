import React from 'react';
import { data, images } from '../../constants';

import './SpecialMenu.css';

const renderMenuItem = (item, index) => (
  <div className="app__specialmenu_item" key={`${item.title}-${index}`}>
    <div className="app__specialmenu_item-header">
      <h3 className="app__specialmenu_item-title p__cormorant">{item.title}</h3>
      <div className="app__specialmenu_item-divider" />
      <p className="app__specialmenu_item-price p__cormorant">{item.price}</p>
    </div>
    <p className="app__specialmenu_item-tags p__opensans">{item.tags}</p>
  </div>
);

const SpecialMenu = () => (
  <div className="app__specialmenu app__bg section__padding" id="menu">
    <div className="app__specialmenu-title flex__center">
      <p className="p__cormorant">Menu That Fits Your Palatte</p>
      <h1 className="headtext__cormorant">Today's Special</h1>
    </div>

    <div className="app__specialmenu-content">
      <div className="app__specialmenu-column">
        <p className="app__specialmenu-category p__cormorant">Wine & Beer</p>
        <div className="app__specialmenu-list">
          {data.wines.map(renderMenuItem)}
        </div>
      </div>

      <div className="app__specialmenu-center">
        <img src={images.menu} alt="special menu" className="app__specialmenu-image" />
        <button type="button" className="custom__button app__specialmenu-button">View Full Menu</button>
      </div>

      <div className="app__specialmenu-column">
        <p className="app__specialmenu-category p__cormorant">Cocktails</p>
        <div className="app__specialmenu-list">
          {data.cocktails.map(renderMenuItem)}
        </div>
      </div>
    </div>
  </div>
);

export default SpecialMenu;
