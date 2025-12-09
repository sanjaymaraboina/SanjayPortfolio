import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <>
      <div className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <img src="petsection1.svg" className="petal-icon" alt="icon" />
            We care of your <span className="highlight">Beloved Paws</span>
          </h1>
          <p className="hero-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br/>
             Suspendisse justo ligula, facilisis quis eros at.
          </p>
          <div className="paw-prints-section">
            <img src="petsection4.svg" alt="Paw print" className="paw-print-large" />
            <img src="petsection4.svg" alt="Paw print" className="paw-print-small-1" />
            <img src="petsection4.svg" alt="Paw print" className="paw-print-small-2" />
          </div>
        </div>
        <div className="hero-image">
          <img src="petsection1.svg" className="dog-header-icon" alt="icon" />
          <img 
            src="https://zaanvarprods3.b-cdn.net/media/1763640852032-Dogimage.png" 
            alt="Happy Golden Retriever" 
            className="dog-image"
          />
          <img 
            src="petsection3.svg" 
            alt="Neck icon" 
            className="dog-neck-icon"
          />
          <img 
            src="petsection4.svg" 
            alt="Hip icon" 
            className="dog-hip-icon"
          />
          <img 
            src="petsection2.svg" 
            alt="Left leg icon" 
            className="dog-left-leg-icon"
          />
        </div>
      </div>
    </div>
    <section className="pet-breeds-section">
        <div className="pet-breeds-container">
          <h2 className="pet-breeds-title">Pet Breeds</h2>
          <p className="pet-breeds-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas nec faucibus felis.<br /> In hac habitasse platea dictumst. Morbi quis volutpat ex.
          </p>
          <div className="pet-breeds-cards">
            <div className="pet-breed-card">
              <div className="pet-breed-image-wrapper">
                <img 
                  src="Dog1.jpg" 
                  alt="Rottweiler" 
                  className="pet-breed-image"
                />
              </div>
              <button className="pet-breed-button">Rottweiler</button>
            </div>
            <div className="pet-breed-card">
              <div className="pet-breed-image-wrapper">
                <img 
                  src="Dog2.jpg" 
                  alt="Chihuahua" 
                  className="pet-breed-image"
                />
              </div>
              <button className="pet-breed-button">Rottweiler</button>
            </div>
            <div className="pet-breed-card">
              <div className="pet-breed-image-wrapper">
                <img 
                  src="Dog3.jpg" 
                  alt="Pomeranian" 
                  className="pet-breed-image"
                />
              </div>
              <button className="pet-breed-button">Rottweiler</button>
            </div>
            <div className="pet-breed-card">
              <div className="pet-breed-image-wrapper">
                <img 
                  src="Dog4.jpg" 
                  alt="Rottweiler" 
                  className="pet-breed-image"
                />
              </div>
              <button className="pet-breed-button">Rottweiler</button>
            </div>
            <div className="pet-breed-card">
              <div className="pet-breed-image-wrapper">
                <img 
                  src="Dog5.jpg" 
                  alt="Pomeranian" 
                  className="pet-breed-image"
                />
              </div>
              <button className="pet-breed-button">Rottweiler</button>
            </div>
          </div>
          <a href="#" className="view-all-link">View All</a>
        </div>
      </section>
      <section className="pet-genie-section">
        <div className="pet-genie-container">
          <h2 className="pet-genie-title">Pet Genie</h2>
          <p className="pet-genie-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas nec faucibus felis. <br />In hac habitasse platea dictumst. Morbi quis volutpat ex.
          </p>
          <div className="pet-genie-cards">
            <div className="pet-genie-card">
              <svg className="heart-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FF8C42"/>
              </svg>
              <h3 className="pet-genie-card-title">Safari</h3>
              <p className="pet-genie-card-subtitle">
                Suitable For: <strong>Dogs</strong>, <br /><strong className='cat-text'>Cats</strong>
              </p>
            </div>
            <div className="pet-genie-card">
              <svg className="heart-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FF8C42"/>
              </svg>
              <h3 className="pet-genie-card-title">Sahil</h3>
              <p className="pet-genie-card-subtitle">
                Suitable For: <strong>Dogs</strong>, <br /><strong className='cat-text'>Cats</strong>
              </p>
            </div>
            <div className="pet-genie-card">
              <svg className="heart-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FF8C42"/>
              </svg>
              <h3 className="pet-genie-card-title">Sailor</h3>
              <p className="pet-genie-card-subtitle">
                Suitable For: <strong>Dogs</strong>, <br /><strong className='cat-text'>Cats</strong>
              </p>
            </div>
            <div className="pet-genie-card">
              <svg className="heart-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FF8C42"/>
              </svg>
              <h3 className="pet-genie-card-title">Salamander</h3>
              <p className="pet-genie-card-subtitle">
                Suitable For: <strong>Dogs</strong>, <br /><strong className='cat-text'>Cats</strong>
              </p>
            </div>
          </div>
          <a href="#" className="view-all-link">View All</a>
        </div>
      </section>
      <section className="pet-products-section">
        <div className="pet-products-container">
          <h2 className="pet-products-title">Pet Products</h2>
          <p className="pet-products-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas nec faucibus felis.<br/> In hac habitasse platea dictumst. Morbi quis volutpat ex.
          </p>
          <div className="pet-products-grid">
            <div className="pet-product-banner pet-food-banner">
              <div className="banner-content">
                <span className="discount-text">50%off</span>
                <h3 className="product-name">Pet Food</h3>
                <button className="shop-now-button">Shop Now</button>
              </div>
              <img src="petproduction.svg" alt="Pet Food" className="pet-food-image" />
              <img src="petproduction1.svg" alt="Pet Production" className="pet-food-bottom-image" />
              <div className="pet-food-bottom-orange-circle"></div>
              <div className="pet-food-bottom-white-circle"></div>
              <img src="petproduction2.svg" alt="Pet Production 2" className="pet-food-left-image" />
              <div className="pet-food-ear-circle"></div>
              <div className="pet-food-white-circle"></div>
            </div>
            <div className="pet-product-banner pet-toys-banner">
              <div className="banner-toys">
                <span className="discount-text discount-pink">50%off</span>
                <h3 className="product-name">Pet Toys</h3>
                <button className="shop-now-button">Shop Now</button>
              </div>
              <img src="petproduction3.svg" alt="Pet Toys" className="pet-toys-image" />
              <img src="petproduction5.svg" alt="Pet Production" className="pet-toys-left-image" />
              <div className="pet-toys-pink-circle"></div>
              <div className="pet-toys-white-circle"></div>
              <div className="pet-toys-right-sky-circle"></div>
              <div className="pet-toys-right-pink-circle"></div>
              <div className="pet-toys-middle-pink-circle"></div>
              <div className="pet-toys-middle-sky-circle"></div>
              <img src="petproduction4.svg" alt="Pet Production" className="pet-toys-bottom-image" />
            </div>
            <div className="pet-product-banner pet-vertical-banner">
              <div className="banner-content">
                <span className="discount-text discount-pink">50%off</span>
                <h3 className="product-name">Pet Treats</h3>
                <button className="shop-now-button">Shop Now</button>
              </div>
              <img src="petproduction6.svg" alt="Pet Treats" className="pet-treats-image" />
              <div className="pet-treats-image-right-pink-circle"></div>
              <div className="pet-treats-image-right-sky-circle"></div>
              <img src="petproduction7.svg" alt="Pet Production" className="pet-treats-left-image" />
              <div className="pet-treats-left-pink-circle"></div>
              <div className="pet-treats-left-sky-circle"></div>
              <div className="pet-treats-middle-pink-circle"></div>
              <div className="pet-treats-middle-sky-circle"></div>
              <div className="pet-treats-right-pink-circle"></div>
              <div className="pet-treats-right-sky-circle"></div>
              <img src="petproduction8.svg" alt="Pet Production" className="pet-treats-right-image" />
            </div>
            <div className="pet-product-banner pet-cloths-banner">
              <div className="banner-content">
                <span className="discount-text discount-pink">50%off</span>
                <h3 className="product-name">Pet Cloths</h3>
                <button className="shop-now-button">Shop Now</button>
              </div>
              {/* Dark black circle */}
              <div className="pet-cloths-black-circle"></div>
          
              <div className="pet-cloths-white-circle"></div>
            
              
              {/* Dog image in the middle */}
              <img src="petcloths.svg" alt="Pet Cloths" className="pet-cloths-image" />
              {/* Left design above dog */}
              <div className="pet-cloths-left-design">
                <div className="pet-cloths-left-black-circle"></div>
                <div className="pet-cloths-left-white-circle"></div>
               
              </div>
              {/* Right design above dog (reversed) */}
              <div className="pet-cloths-right-design">
                <div className="pet-cloths-right-black-circle"></div>
                <div className="pet-cloths-right-white-circle"></div>
                
              </div>
              <img src="petcloths3.svg" alt="Pet Production" className="pet-cloths-left-image" />
              <img src="petcloths1.svg" alt="Pet Cloths" className="pet-cloths-bottom-image" />
            </div>
            <div className="pet-product-banner pet-grooming-banner">
              <div className="banner-content">
                <div className="pet-grooming-discount-wrapper">
                  <img src="petgroming1.svg" alt="Pet Grooming" className="pet-grooming-left-image" />
                  <span className="discount-text discount-pink">50%off</span>
                </div>
                <h3 className="product-name">Pet Grooming<br /> Products</h3>
                <button className="shop-now-button">Shop Now</button>
              </div>
              <div className="pet-grooming-pink-circle"></div>
              <div className="pet-grooming-sky-circle"></div>
              <div className="pet-grooming-right-design">
                <div className="pet-grooming-right-sky-circle"></div>
                <div className="pet-grooming-right-pink-circle"></div>
              </div>
            
              <div className="pet-grooming-right-pink-circle-2"></div>
              <div className="pet-grooming-right-sky-circle-2"></div>
              <img src="petgroming2.svg" alt="Pet Grooming" className="pet-grooming-bottom-image" />
              <img src="petgroming3.svg" alt="Pet Grooming" className="pet-grooming-top-image" />
            </div>
          </div>
          <a href="#" className="view-all-link">View All</a>
        </div>
      </section>
      <section className="pet-shops-section">
        <div className="pet-shops-container">
          <div className="pet-shops-content">
            <div className="pet-shops-text">
              <h2 className="pet-shops-title">Pet Shops</h2>
              <p className="pet-shops-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br />
                Maecenas nec faucibus felis.<br />
                In hac habitasse platea dictumst. Morbi quis volutpat<br/>ex.
              </p>
              <button className="pet-shops-button">Vist now..!</button>
            </div>
            <div className="pet-shops-image-wrapper">
              <img 
                src="https://zaanvarprods3.b-cdn.net/media/1763708817946-petshop.png" 
                alt="Pet Shop Interior" 
                className="pet-shops-image"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

