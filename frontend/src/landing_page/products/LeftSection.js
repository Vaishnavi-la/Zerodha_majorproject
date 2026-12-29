import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-3">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5 mt-3 mt-md-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div className="d-flex flex-wrap gap-4">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo
            </a>
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More
            </a>
          </div>
          <div className="mt-3 d-flex flex-wrap gap-3">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
                className="img-fluid"
              />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="Download on the App Store"
                className="img-fluid"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;