import React from "react"
import ReactDOM from "react-dom/client";

// const heading = React.createElement("h1", {id:"heading"}, "Episode 3");

const heading = <h1>Episode 3 React Element</h1> // react element

console.log(heading);

// //  JSX
// const jsxheading = <h1 className="jsxHeading" tabIndex="1">Episode 3 about jsx and react</h1>
// console.log(jsxheading);


// const HeadingComponent = () => {
//     return <h1>Episode 3 React Component</h1>
// }

// const HeadingComponent = () => {
//     return (
//     <div>
//         <h1>Episode 3 React Component</h1>
//     </div>
//     )
// } // React Component

const Title = ()=>{
    return <h1 className="head" tabIndex="1"
    >Episode 3 Title Component</h1>
} 
//This is called Component Compositions
const HeadingComponent = () => {
    return (
    <div>
        {Title()}
        <Title />
        <h1>Episode 3 React Component</h1>
    </div>
    )
} // React Component

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<HeadingComponent />);
