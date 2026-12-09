import { NavLink } from "react-router";

function Nawigacja() {
  return (
    <nav>
      <NavLink to="/" end>Start</NavLink>
      <NavLink to="/quiz">Quiz</NavLink>
      <NavLink to="/historia">Historia</NavLink>
    </nav>
  );
}

export default Nawigacja;
