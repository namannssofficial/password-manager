import Navbar from "./components/navbar";
import Manager from "./components/Manager";
import Footer from "./components/footer";

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div> 
      <Manager className="m-0 p-0" /> {/* Manager takes up remaining space */}
      <Footer className="m-0 p-0" /> {/* Footer sticks to the bottom */}
    </>
  );
}

export default App;
