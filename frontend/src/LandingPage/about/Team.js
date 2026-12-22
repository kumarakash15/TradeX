import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row mb-5 mt-5">
        <h1 className="fs-3 text-center">People</h1>
        <div className="col p-5 text-center">
          <img
            src="media/images/akash.jpeg" alt="profile"
            style={{ borderRadius: "100%", width: "60%" }}
          />
          <h4 className="mt-4">Akash Kumar Sahoo</h4>
          <h5>Founder, CEO</h5>
        </div>
        <div className="col p-5">
          <p>
            Akash bootstrapped and founded Trade X in 2026 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Trade X has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing Vollyball is his zen.</p>
          <a
            className="col m-4 text-dark fs-2"
            href="https://linkedin.com/in/akash150604/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>

          <a
            className="col m-4 text-dark fs-2"
            href="https://x.com/AkashKu74567742"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-x-twitter"></i>
          </a>

          <a
            className="col m-4 text-dark fs-2"
            href="https://www.instagram.com/akash_sahoo_15/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Team;
