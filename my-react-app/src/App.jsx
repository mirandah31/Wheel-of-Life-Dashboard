import './App.css';
import { useState } from "react";

function Category(props) {
  return <button>{props.text}</button>;
}

function Title() {
  return <h1 style={{color:"lightBlue"}}>My Dashboard</h1>;
}

function Sections() {
  return (
    <>
      <Category text="Friends" />
      <Category text="Family" />
      <Category text="Career" />
      <Category text="Finance" />
      <Category text="Health & Fitness" />
      <Category text="Personal Growth" />
      <Category text="Mental Wellbeing" />
      <Category text="Fun & Leisure" />
      <Category text="Community" />
    </>
  );
}

function App() {
  return (
    <>
      <Title />
      <Sections />
    </>
  );
}

export default App;
