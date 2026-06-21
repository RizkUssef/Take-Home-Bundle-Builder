import Camera from "../assets/icons/camera.svg";
import WyzeCam from "../assets/Wyze Cam v4/Wyze.png";
import WhiteWyzeCam from "../assets/Wyze Cam v4/Wyze white.png";
import GrayWyzeCam from "../assets/Wyze Cam v4/Wyze gray.png";
import BlackWyzeCam from "../assets/Wyze Cam v4/Wyze black.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex gap-10 w-full">
      <div className="w-[768px] bg-steps-bg rounded-[10px]">
        <div className="w-full border-b border-steps-divider p-[10px] ">
          <p className="step-label">Step 1 of 4</p>
        </div>
        <div className="flex justify-between items-center w-full p-[10px]">
          <div className="flex justify-between items-center gap-2">
            <img className="step-icon" src={Camera} alt="Step icon" />
            <h1 className="step-title">Choose your cameras</h1>
          </div>
          <div className="flex justify-between items-center gap-1">
            <p className="selection-badge">
              <span>2</span> selected
            </p>
            <span className="selection-badge">n</span>
          </div>
        </div>
        <div className="products-list">
          <div className="product-card product-card--selected">
            <div className="product-card-image">
              <div className="offer-badge">
                <p className="">25% OFF</p>
              </div>
              <img
                className="w-full h-full object-cover"
                src={WyzeCam}
                alt="Wyze cam v4 image"
              />
            </div>
            <div className="product-card-details">
              <h1 className="product-card-title">Wyze Cam v4</h1>
              <p className="product-card-description">The clearest Wyze Cam ever made.</p>
              <Link className="product-card-link" to="/">
                Learn More
              </Link>
              <div className="color-options">
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={WhiteWyzeCam}
                    alt="White Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">White</p>
                </div>
                <div className="color-swatch color-swatch--selected">
                  <img
                    className="color-swatch-image"
                    src={GrayWyzeCam}
                    alt="Gray Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Gray</p>
                </div>
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={BlackWyzeCam}
                    alt="Black Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Black</p>
                </div>
              </div>
              <div className="product-card-footer">
                <div className="flex justify-between items-center gap-2">
                  <button className="stepper-button" disabled>-</button>
                  <p className="stepper-value">1</p>
                  <button className="stepper-button">+</button>
                </div>
                <div className="price-display">
                  <p className="price-original">$99</p>
                  <p className="price-current">$50</p>
                </div>
              </div>
            </div>
          </div>
          <div className="product-card">
            <div className="product-card-image">
              <div className="offer-badge">
                <p className="">25% OFF</p>
              </div>
              <img
                className="w-full h-full object-cover"
                src={WyzeCam}
                alt="Wyze cam v4 image"
              />
            </div>
            <div className="product-card-details">
              <h1 className="product-card-title">Wyze Cam v4</h1>
              <p className="product-card-description">The clearest Wyze Cam ever made.</p>
              <Link className="product-card-link" to="/">
                Learn More
              </Link>
              <div className="color-options">
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={WhiteWyzeCam}
                    alt="White Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">White</p>
                </div>
                <div className="color-swatch color-swatch--selected">
                  <img
                    className="color-swatch-image"
                    src={GrayWyzeCam}
                    alt="Gray Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Gray</p>
                </div>
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={BlackWyzeCam}
                    alt="Black Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Black</p>
                </div>
              </div>
              <div className="product-card-footer">
                <div className="flex justify-between items-center gap-2">
                  <button className="stepper-button" disabled>-</button>
                  <p className="stepper-value">1</p>
                  <button className="stepper-button">+</button>
                </div>
                <div className="price-display">
                  <p className="price-original">$99</p>
                  <p className="price-current">$50</p>
                </div>
              </div>
            </div>
          </div>
          <div className="product-card">
            <div className="product-card-image">
              <div className="offer-badge">
                <p className="">25% OFF</p>
              </div>
              <img
                className="w-full h-full object-cover"
                src={WyzeCam}
                alt="Wyze cam v4 image"
              />
            </div>
            <div className="product-card-details">
              <h1 className="product-card-title">Wyze Cam v4</h1>
              <p className="product-card-description">The clearest Wyze Cam ever made.</p>
              <Link className="product-card-link" to="/">
                Learn More
              </Link>
              <div className="color-options">
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={WhiteWyzeCam}
                    alt="White Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">White</p>
                </div>
                <div className="color-swatch color-swatch--selected">
                  <img
                    className="color-swatch-image"
                    src={GrayWyzeCam}
                    alt="Gray Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Gray</p>
                </div>
                <div className="color-swatch">
                  <img
                    className="color-swatch-image"
                    src={BlackWyzeCam}
                    alt="Black Wyze cam v4 image"
                  />
                  <p className="color-swatch-text">Black</p>
                </div>
              </div>
              <div className="product-card-footer">
                <div className="flex justify-between items-center gap-2">
                  <button className="stepper-button" disabled>-</button>
                  <p className="stepper-value">1</p>
                  <button className="stepper-button">+</button>
                </div>
                <div className="price-display">
                  <p className="price-original">$99</p>
                  <p className="price-current">$50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-1/3 bg-steps-bg rounded-[10px] p-[10px]"></div>
    </div>
  );
};

export default Home;

