import React from 'react'
import "./DescriptionBox.css"
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum distinctio quae architecto hic quam velit ipsa non, sed iste. Aut!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui dolores nesciunt temporibus quibusdam corrupti nam perspiciatis est, cupiditate reiciendis libero?</p>
      </div>
    </div>
  )
}

export default DescriptionBox
