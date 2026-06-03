import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EventSentimentAnalyzer from "./components/EventSentimentAnalyzer";

function App() {

  const navLinks = [
    {
      title: "Home",
      url: "#"
    }
  ]

  return (
    <>
      <Navbar title="React Demos" links={navLinks}/>

      <EventSentimentAnalyzer />

      <Footer title="A React + Transformers Workshop website" />
    </>
  );
}

export default App;