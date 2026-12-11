import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container my-5r">
      <div className="row align-items-center g-4 mt-3">
        <div className="col-12 col-md-5 text-center text-md-start">
          <h1 className="mb-3">{productName}</h1>
          <p className="text-muted mb-4">{productDescription}</p>
          {/* Links */}
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
            <a href={learnMore} className="text-decoration-none">
              Learn more <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-12 col-md-7 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
