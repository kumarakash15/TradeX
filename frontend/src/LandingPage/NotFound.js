import React from "react";
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container text-center p-5 mb-5">
      <h1 className="m-3">404 Not Found</h1>
      <p className="mb-3 fs-4">Sorry! This page not Exit.</p>
      <Link className='p-2 btn btn-primary' to="/">Back To Home Page</Link>
    </div>
  );
}

export default NotFound;
