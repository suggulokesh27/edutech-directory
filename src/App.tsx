import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CoursesContainer from "./components/CoursesContainer";

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-blue-50">
      <Header />

     <main className="flex-grow max-w-7xl mx-auto px-4 py-6">
        <CoursesContainer />
      </main>

      <Footer />
    </div>
  );
};

export default App;