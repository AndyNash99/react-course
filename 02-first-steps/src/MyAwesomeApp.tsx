import type { CSSProperties } from "react";

export function MyAwesomeApp() {

  const firstName = "Andrés";
  const lastName = "Guevara";

  const favoriteGames = ["Elden Ring", "Super Smash Bros", "The Witcher 3"];
  const isActive = false;

  const address = {
    zipCode: "ABC-123",
    county: "Mexico",
  };

  const myStyles: CSSProperties = {
    backgroundColor: "#fafafa",
    borderRadius: 20,
    padding: 10,
    marginTop: 30,
  }

  return (
    <div data-testid="div-app">
      <h1 data-testid="first-name-title"> {firstName} </h1>
      <h3> {lastName} </h3>

      <p className="mi-clase-favorita">{favoriteGames.join(", ")}</p>
      <p>{2 + 2}</p>

      <h1>{isActive ? "Activo" : "No activo"}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </div>
  );
}