import React from "react";
import NowBar from "./Components/NowBar";
import Product from "./Components/Product";
import Feedback from "./Components/Feedback";
import Footer from "./Components/Footer";
import DefaultexportComponent from "./Components/DefaultexportComponent";

function App() {
  return (
    <div>
      <NowBar />
      <Product />
      <Feedback />
      <Footer />
      <DefaultexportComponent
        name="John Doe"
        position="Software Engineer"
        img="https://cdn.faire.com/fastly/d74239d5a72f6753bb4fd615587d29b56441d24f011661848e5fc3c58951b29e.jpeg?bg-color=FFFFFF&dpr=1&fit=crop&format=jpg&height=720&width=720"
      />
    </div>
  );
}

export default App;