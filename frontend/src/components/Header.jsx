import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { myHeaderLinks } from "../datas/datas";

function Header() {
  const location = useLocation();
  const [menu_items, setMenu] = useState(myHeaderLinks);

  // Update active status based on current path
  const setActiveFn = (activePath) => {
    setMenu(prev =>
      prev.map(item =>
        item.path === activePath
          ? { ...item, active: true }
          : { ...item, active: false }
      )
    );
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white fixed-top navbar-light shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand text-primary" href="/"><b>Iamneo</b></a>
          <button
            className="navbar-toggler d-lg-none"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
            aria-label="Toggle navigation"
          >
            <span><i className="fa fa-bars"></i></span>
          </button>

          <div className="collapse navbar-collapse d-none d-lg-flex" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {menu_items.map((e, i) => (
                <li className="nav-item" key={i}>
                  <Link
                    to={e.path}
                    className={location.pathname === e.path ? "nav-link active" : "nav-link"}
                    onClick={() => setActiveFn(e.path)}
                  >
                    {e.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="offcanvas offcanvas-end d-lg-none offcanvas.custom-offcanvas"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav">
                {menu_items.map((e, i) => (
                  <li className="nav-item" key={i}>
                    <Link
                      to={e.path}
                      className={location.pathname === e.path ? "nav-link active" : "nav-link"}
                      onClick={() => setActiveFn(e.path)}
                    >
                      {e.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <br />
      <br />
      <br />
    </>
  );
}

export default Header;
