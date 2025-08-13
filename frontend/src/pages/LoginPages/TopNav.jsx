import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { myHeaderLinksUser } from "../../datas/userLoginNav";
import Swal from "sweetalert2";

function TopNav() {
  const location = useLocation();
  const [menu_items, setMenu] = useState(myHeaderLinksUser);
  const nav = useNavigate();
  const logoutFn = () => {
    Swal.fire({
    title: 'Are you sure?',
    text: 'You will be logged out!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, logout!',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33'
  }).then((result) => {
    if (result.isConfirmed) {
      // Clear session or token
      localStorage.clear();

      // Show logout toast
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'error',
        title: 'Logout Successful!',
        showConfirmButton: false,
        timer: 1900,
        timerProgressBar: true,
        customClass: {
          icon: 'custom-icon-color' // optional if you styled it
        },
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer);
          toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
      });

      // Navigate after short delay
      setTimeout(() => {
        nav('/login');
      }, 1900); // match the toast duration
    }
  });
};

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
          <a className="navbar-brand text-primary" href="/dashboard"><b>Iamneo</b></a>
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
                  {e.name!=="Logout"?
                    <Link
                      to={"/dashboard"+e.path}
                      className={location.pathname === e.path ? "nav-link active" : "nav-link"}
                      onClick={() => setActiveFn(e.path)}
                    >
                      {e.name}
                    </Link>:
                    <div
                      className={"nav-link"}
                      onClick={logoutFn}
                      style={{cursor:"pointer"}}
                    >
                      {e.name}
                    </div>
                    }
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
                    {e.name!=="Logout"?
                    <Link
                      to={e.path}
                      className={location.pathname === e.path ? "nav-link active" : "nav-link"}
                      onClick={() => setActiveFn(e.path)}
                    >
                      {e.name}
                    </Link>:
                     <div
                      className={"nav-link"}
                      onClick={logoutFn}
                    >
                      {e.name}
                    </div>
                    
                    }
                    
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

export default TopNav;
