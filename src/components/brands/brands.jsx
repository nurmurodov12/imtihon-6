import React from 'react'
import apple from '../../image/apple.png'
import sony from '../../image/sony.png'
import samsung from '../../image/samsung.png'
import canon from '../../image/cannon.png'
import huawe from '../../image/huawe.png'
import lenovo from '../../image/lenovo.png'
import appleWatch from '../../image/apple-watch.png'

import './brands.css'

const Brands = () => {
  return (
    <div className='container brands'>
        <div className="subtitle">
            <h1>Top Brands</h1>
        </div>

        <div className='brands-img'>
            <img src={apple} alt="" />
            <img src={sony} alt="" />
            <img src={samsung} alt="" />
            <img src={canon} alt="" />
            <img src={huawe} alt="" />
            <img src={lenovo} alt="" />
        </div>

        <div className='watch'>
            <div className="watch-left">
                <h1>Smart Watch</h1>
                <p>Various designs and brands</p>
                <button>view</button>
            </div>

            <div className="watch-right">
                <img src={appleWatch} alt="" />
            </div>

            <div className='back-right'>
                
            </div>
        </div>
    </div>
  )
}

export default Brands