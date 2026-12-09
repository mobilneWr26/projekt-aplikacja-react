
import { Outlet } from "react-router";
import Nawigacja from "./Nawigacja";
import Stopka from "./Stopka";

function Layout() {
  return (
    <>
      <Nawigacja />

      <main>
        <Outlet />
      </main>

      <Stopka />
    </>
  );
}

export default Layout;
