import ReactDOM from "react-dom/client";
import Header from "./components/Header"
import Body from "./components/Body"

const AppComponent = () => {
    return <div className="App"> <Header/> <Body/> </div>
}


// body component
//   - search
//   - restaurant container with restaurant cards

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppComponent />);