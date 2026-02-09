import { NavLink } from "react-router-dom";

function Navbar() {
    return (
       <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-10 py-2 bg-black">
      <div className="max-w-[1500px] mx-auto">
        <nav className="h-[98px] flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <img src="/img/LOGO.png" alt="StreamVibe" className="h-10 w-10" />
            <span className="text-white text-xl font-bold">
              StreamVibe
            </span>
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex items-center gap-12 text-[15px] border-b-2 rounded-xl py-5 px-5 bg-black">
            {[
              { name: "Home", path: "/" },
              { name: "Movies & Shows", path: "/movies" },
              { name: "Support", path: "/support" },
              { name: "Subscriptions", path: "/subscriptions" },
            ].map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative pb-1 transition-all duration-300
                    ${
                      isActive
                        ? "text-white after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-600"
                        : "text-gray-400 hover:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* RIGHT ICONS (DESKTOP) */}
          <div className="hidden lg:flex items-center gap-5">
            <img src="./icon/Search.png" className="w-7 h-7 opacity-80" />
            <img src="./icon/Notification.png" className="w-7 h-7 opacity-80" />
          </div>

          {/* HAMBURGER (MOBILE) */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white text-3xl"
          >
            ☰
          </button>
        </nav>

        {/* MOBILE MENU */}
        {open && (
          <div className="lg:hidden bg-black mt-2 rounded-xl p-5">
            <ul className="flex flex-col gap-5 text-center">
              {[
                { name: "Home", path: "/" },
                { name: "Movies & Shows", path: "/movies" },
                { name: "Support", path: "/support" },
                { name: "Subscriptions", path: "/subscriptions" },
              ].map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className="text-gray-300 hover:text-white"
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
    );
}

export default Navbar;
