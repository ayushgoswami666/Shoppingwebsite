import React, { useState } from "react";
import Header from "./component/Header";
import Body from "./component/body";
// import Footer from "./footer";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Body searchQuery={searchQuery} />
      {/* <Footer /> */}
    </div>
  );
}
