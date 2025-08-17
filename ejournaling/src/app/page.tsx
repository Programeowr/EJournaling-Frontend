import Header from "../components/header";
import About from "../components/about";
import Browse from "../components/browse";
import Favorite from "../components/favorite";

export default function Home() {
  return (
      <div className="mb-20">
        <Header/>
        <About/>
        <Browse/>
        <Favorite/>
      </div>
  );
}
