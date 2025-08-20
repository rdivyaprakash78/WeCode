import "./Header.css";

const Header = () => {
  return (
    <div className="codepage-header">
      <div className="overall-header-container">
        <div className="heading-and-tag">
          <h1>WeCode🐊</h1>
          <p id="tagline">A new way of learning to code</p>
        </div>
        <button className="button" id="end-session-button">
          End Session
        </button>
      </div>
    </div>
  );
};

export default Header;
