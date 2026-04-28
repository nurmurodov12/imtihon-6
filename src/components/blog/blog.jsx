import React from "react";
import "./blog.css";
import meta from "../../image/meta.jpg";
import ears from "../../image/aeser.png";
import bitcoin from "../../image/bitcoin.jpg";
import computer from '../../image/computer.png'
import gurante from '../../image/gurante.png'
import dostavka from '../../image/dostavka.png'
import support from '../../image/support.png'

const Blog = () => {
  return (
    <div className="container blog">
      <div className="subtitle">
        <h1>Our Blogs</h1>
        <button>
          View All <i class="fa-solid fa-angle-right"></i>
        </button>
      </div>

      <div className="blog-divs">
        <div className="blog-div">
          <img src={meta} alt="" />

          <div className="date">
            <p>
              <i class="fa-regular fa-calendar-days"></i>
              August , 8 , 2023
            </p>
            <p>
              <i class="fa-regular fa-clock"></i>3 min read
            </p>
          </div>

          <h2>Meta Platforms plans to release free...</h2>
          <p className="lorem">
            The parent company of Facebook, Meta Platforms, is introducing
            software to help deve...
          </p>
        </div>

        <div className="blog-right">
          <div className="blog-right-one">
            <img src={ears} alt="" />
            <div className="blog-right-info">
              <p className="info">
                8 Things You Probably Didn’t Know About Headphones
              </p>
              <p className="info2">
                Owning a headphone could mean a different thing for different
                people. For some, it act as a fashion statement. It’s easy to
                spot these people, the headphone are almost...
              </p>
              <div className="right-date">
                <p className="date-p">
                  <i class="fa-regular fa-calendar-days"></i>
                  March , 28 , 2023
                </p>

                <i class="fa-regular fa-bookmark"></i>
              </div>
            </div>
          </div>

          <div className="blog-right-one">
            <img src={bitcoin} alt="" />
            <div className="blog-right-info">
              <p className="info">
                Analyzing the August 17th Bitcoin Price Drop
              </p>
              <p className="info2">
                On August 17th at 9:30PM UTC, Bitcoin’s price dropped more than
                8% in a 10-minute window, to a two-month low of under $26k. This
                pulled
              </p>
              <div className="right-date">
                <p className="date-p">
                  <i class="fa-regular fa-calendar-days"></i>
                  August , 17 , 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-partner">
        <div>
            <img src={computer} alt="" />
            <p className="">Latest and Greatest Tech</p>
        </div>

        <div>
            <img src={gurante} alt="" />
            <p className="">Guarantee</p>
        </div>

        <div>
            <img src={dostavka} alt="" />
            <p className="">Free Shipping over 1000$</p>
        </div>

        <div>
            <img src={support} alt="" />
            <p className="">24/7 Support</p>
        </div>
      </div>


    </div>
  );
};

export default Blog;
