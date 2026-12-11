import React from "react";

function CreateTicket() {
  const categories = [
    {
      icon: "fa-solid fa-plus",
      title: "Account Opening",
      links: [
        "Online Account Opening",
        "Offline Account Opening",
        "Company, Partnership and HUF Accounts",
        "NRI Account Opening"
      ]
    },
    {
      icon: "fa-regular fa-circle-user",
      title: "Your Zerodha Account",
      links: [
        "Login Credentials",
        "Account Modification",
        "Account Closure",
        "Profile Details"
      ]
    },
    {
      icon: "fa-solid fa-circle-left",
      title: "Trading and Markets",
      links: [
        "Trading FAQs",
        "Margins and Funds",
        "Orders and Positions",
        "Trading Platforms"
      ]
    },
    {
      icon: "fa-solid fa-indian-rupee-sign",
      title: "Funds",
      links: [
        "Add Funds",
        "Withdraw Funds",
        "Fund Transfer",
        "Payment Issues"
      ]
    },
    {
      icon: "fa-solid fa-people-arrows",
      title: "Console",
      links: [
        "Reports",
        "Portfolio",
        "Tax P&L",
        "Corporate Actions"
      ]
    },
    {
      icon: "fa-solid fa-money-check-dollar",
      title: "Coin",
      links: [
        "Mutual Funds",
        "Payments",
        "Redemption",
        "Coin App"
      ]
    }
  ];

  return (
    <div className="container py-5">
      <h3 className="text-center mb-5 fw-semibold">
        To create a ticket, select a relevant topic
      </h3>

      <div className="row g-4">
        {categories.map((category, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="p-4 border rounded-3 h-100 shadow-sm">

              <h5 className="mb-4 fw-semibold">
                <i className={`${category.icon} text-primary me-2`}></i>
                {category.title}
              </h5>

              <ul className="list-unstyled mb-0">
                {category.links.map((link, i) => (
                  <li className="mb-3" key={i}>
                    <a
                      href="#"
                      className="text-decoration-none text-secondary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        ))}
      </div>
      <div className="container-fluid bg-light py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1 text-secondary">
            Still need help?
          </p>
          <h5 className="fw-semibold">
            Create a support ticket and we'll help you.
          </h5>
          <button className="btn btn-primary mt-2">
            Create Ticket
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;