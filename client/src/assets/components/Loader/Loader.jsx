import React from "react";
import "./Loader.scss";
import NetflixSVGLogo from "../../images/NetflixSVGLogo";

// props:
// - small: show smaller inline loader
// - message: optional text underneath
const Loader = ({ small = false, message = "Loading..." }) => {
  return (
    <div className={small ? "loader inline" : "loader fullscreen"} role="status" aria-live="polite">
      <div className="loader_inner" aria-hidden={false}>
        {/* Logo zoom + glow */}
        <div className="loader_logo_wrap">
          <NetflixSVGLogo className="loader_logo" />
        </div>
        {/* pulse bars under logo */}
        <div className="loader_bars" aria-hidden="true">
          <span className="bar b1" />
          <span className="bar b2" />
          <span className="bar b3" />
          <span className="bar b4" />
          <span className="bar b5" />
        </div>
        {/* Optional message for users */}
        <div className="loader_message">{message}</div>
      </div>
    </div>
  );
};

export default Loader;
