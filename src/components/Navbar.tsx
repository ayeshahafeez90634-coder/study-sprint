import useTheme from "../hooks/useTheme";


function Navbar() {

  const { dark, setDark } = useTheme();


  return (

    <header className="header">

      <div className="brand">

        <span className="brand-dot"></span>

        <span>
          STUDY SPRINT
        </span>

      </div>


      <button
        className="theme-btn"
        onClick={() => setDark(!dark)}
      >

        <span className="theme-circle"></span>

        {dark ? "Dark" : "Light"}

      </button>


    </header>

  );

}


export default Navbar;