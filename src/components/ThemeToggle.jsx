import { useState } from "react";

function ThemeToggle() {

  const [dark,setDark] =
  useState(true);

  const changeTheme = () => {

    document.body.classList.toggle(
      "light-theme"
    );

    setDark(!dark);
  };

  return (
    <button
      onClick={changeTheme}
      className="theme-btn"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;