// The {} below is for the attribute. Like passing the id, class and other attributes.
// const head = React.createElement("h1", {
//     id: "heading",
//     xyz: "abc"
// }, 
// "Hello World from React!!");

// console.log(head);

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(head);

// Create an h1 tag inside a div which is again inside a div

/*
<div id="parent">
    <div id="child1">
        <h1>I am an h1 tag</h1>
        <h1>I am an h1 tag</h1>
    </div>
    <div id="child2">
        <h1>I am an h1 tag</h1>
        <h1>I am an h1 tag</h1>
    </div>
</div>

ReactElement(Object) -> HTML(Browser Understands)
*/

const parent = React.createElement("div", {id: "parent"}, [
    React.createElement("div", {id: "child1"}, [
        React.createElement("h1", { className: "a" }, "I am an H1 tag for the first child"),
        React.createElement("h2", { className: "a" }, "I am an H2 tag for the second child")
    ]),
    React.createElement("div", {id: "child2"}, [
        React.createElement("h1", { className: "a" }, "I am an H1 tag of the second child"),
        React.createElement("h2", { className: "a" }, "I am an H2 element of the second child")
    ])
]);

// JSX

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);