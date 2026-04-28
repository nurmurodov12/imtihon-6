import React from "react";
import "./series.css";
import iphone from "../../image/iphone15.png";
import playstation from "../../image/playstation.png";
const Series = () => {
  return (
    <div className="container series">
      <div className="series-left">
        <div className="series-left-left">
          <p>
            Iphone <span>15 Series</span>
          </p>
          <img src={iphone} alt="" />
        </div>

        <div className="series-left-right">
          <div>
            <div className="card-right">
              <p>
                8 <br /> <span>Days</span>
              </p>
            </div>

            <div className="card-right">
              <p>
                8 <br /> <span>Days</span>
              </p>
            </div>

            <div className="card-right">
              <p>
                8 <br /> <span>Days</span>
              </p>
            </div>

            <div className="card-right">
              <p>
                8 <br /> <span>Days</span>
              </p>
            </div>
          </div>
          <h2>It feels good to be the first</h2>
          <p className="lorem">
            Get ready for the future of smartphones.Experience innovation like
            never before. Stay tuned for the big iPhone 15 pre-sale.
          </p>
          <button>Register Now</button>
        </div>
      </div>

      <div className="series-right">
        <div className="back-dev"></div>
        <h1>Play Station 5</h1>

        <div className="back-dev2"></div>
        <div className="series-right-img">
          <p>Digital Edition + 2TB</p>
          <img src={playstation} alt="" />
        </div>

        <button>Buy Now</button>
      </div>
    </div>
  );
};

export default Series;
