import React from "react";
import FixtureList from "./FixtureList";
import fixtures from './Fixtures';
import './index.css';
import Footer from "./Footer";
import Header from "./Header";

const App = () => {
    return (
        <div className="tc">
        <Header />
        <FixtureList fixtures = {fixtures}/>
        
        <Footer />
        </div>
    );
}
export default App;