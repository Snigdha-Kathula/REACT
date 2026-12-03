import React from "react";
import ReactDOM from "react-dom/client";

// const heading = React.createElement("h1", {id: "main-heading", xyz: "abc"}, "Hello World from, React!");
// console.log(heading); // object representation of the React element
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

/* <div id="parent">
    <div id="child">
        <h1>Hello from parent-child-h1</h1>
    </div>
</div> */
// const parent = React.createElement(
//     "div", {id: "parent"}, React.createElement(
//         "div", {id: "child"}, React.createElement(
//             "h1", {}, "Hello from parent-child-h1"
//         )
//     )
// )
// console.log(parent)
// ReactDOM.createRoot(document.getElementById("root")).render(parent)


/* <div id="parent">
    <div id="child">
        <h1>Hello from parent-child-h1</h1>
        <h2>Hello from parent-child-h2</h2>
    </div>
</div> */
// const parent = React.createElement(
//     "div", {id: "parent"}, React.createElement(
//         "div", {id: "child"}, 
//         [React.createElement(
//             "h1", {}, "Hello from parent-child-h1"
//         ),
//         React.createElement(
//             "h2", {}, "Hello from parent-child-h2"
//         )
//     ]
//     )
// )
// console.log(parent)
// ReactDOM.createRoot(document.getElementById("root")).render(parent)

/* <div id="parent">
    <div id="child1">
        <h1>Hello from parent-child-h1</h1>
        <h2>Hello from parent-child-h2</h2>
    </div>
    <div id="child2">
        <h1>Hello from parent-child-h1</h1>
        <h2>Hello from parent-child-h2</h2>
    </div>
</div> */



const parent = React.createElement(
    "div", {id: "parent"}, 
    [
        React.createElement(
            "div", {key: "child1"},
            [React.createElement(
                "h1", {key: "child1-h1"}, "Hello from parent-child-h1"
            ),
            React.createElement(
                "h2", {key: "child1-h2"}, "Hello from parent-child-h2"
            )
            ]
        ),
        React.createElement(
            "div", {key: "child2"},
            [React.createElement(
                "h1", {key: "child2-h1"}, "Hello from parent-child-h1"
            ),
            React.createElement(
                "h2", {key: "child2-h2"}, "Hello from parent-child-h2"
            )
            ]
        )
    ]
)
console.log(parent)
ReactDOM.createRoot(document.getElementById("root")).render(parent)
