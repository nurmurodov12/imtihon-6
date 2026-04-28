import React from 'react'
import './categoris.css'


const Categoriscard = ({image, title}) => {
  return (
    <div className='categoris-card'>
        <img src={image} alt="" />
        <p>{title}</p>
    </div>
  )
}

export default Categoriscard