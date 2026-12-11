import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  playStore,
  appleStore,
}) {
  return (
    <div className="container my-5">
      <div className="row align-items-center g-4 mt-3">

        {/* Left Side - Image */}
        <div className="col-12 col-md-7 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
          />
        </div>

        {/* Right Side - Content */}
        <div className="col-12 col-md-5 text-center text-md-start">

          <h1 className="mb-3">{productName}</h1>

          <p className="text-muted mb-4">
            {productDescription}
          </p>

          {/* Links */}
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">

            <a
              href={tryDemo}
              className="text-decoration-none"
            >
              Try demo <i className="fa-solid fa-arrow-right"></i>
            </a>

            <a
              href={learnMore}
              className="text-decoration-none"
            >
              Learn more <i className="fa-solid fa-arrow-right"></i>
            </a>

          </div>

          {/* App Store Badges */}
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start align-items-center gap-3 mt-4">

            <a href={playStore}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
                className="img-fluid"
                style={{ maxWidth: "150px" }}
              />
            </a>

            <a href={appleStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="Download on the App Store"
                className="img-fluid"
                style={{ maxWidth: "150px" }}
              />
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}

export default LeftSection;
