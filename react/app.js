function TodoItem({ todo,toggleTodo }) {
    console.log(todo);

    return jsx(
        'li',
        { className: `todo-item ${todo.completed ? 'completed' : ''}`, onclick: () => toggleTodo(todo.id) },
        todo.text
    );
}
function todoApp() {
    const [items, setItems] = useState([]);
    const [todo, setTodo] = useState("");
    const [check, setCheck] = useState(false)
    const inputRef = useRef();

    function addTodo(e) {

        if (e.key === "Enter") {
            setTodo(e.target.value);
            console.log(25, todo);

            setCheck(true)
            //  setTodo(""); // reset input
            inputRef.current?.focus()
        }
    }
    function toggleTodo(id) {
        setTodo(items.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    }


    useEffect(() => {
        if (todo !== "") {
            setItems([...items, { id: Date.now(), text: todo, completed: false }]);
            setTodo("")
        }
    }, [todo])

    useEffect(() => {


        inputRef.current?.focus()
        if (check) {

            setCheck(false)
        }
    }, [check]);

    return jsx("div", null,
        jsx("section", { className: "todoapp" },
            jsx("header", { className: "header" },
                jsx("h1", { className: "todo-tag" }, "todos"),
                jsx("div", { className: "input-container" },
                    jsx("input", {
                        className: "new-todo",
                        id: "todo-input",
                        type: "text",
                        "data-testid": "text-input",
                        placeholder: "What needs to be done?",
                        onKeyDown: addTodo,
                        ref: inputRef
                    }),

                )
            ),
            jsx("main", { className: "main", "data-testid": "main" },
                jsx(
                    'ul',
                    { className: 'todo-list' },
                    items.filter(todo => todo.text !== "").map(todo => jsx(TodoItem, { key: todo.id, todo, toggleTodo }))
                )
            )
        ),
        jsx("footer", { className: "info" },
            jsx("p", null, "Double-click to edit a todo"),
            jsx("p", null, "Created by the Night Club Team"),
        )
    );
}



const App = () => {
    // const [input, setInput] = useState("")
    // console.log(input);

    // const handelInput = (e) => {
    //     if (e.key == "Enter") setInput(e.target.value)

    // }

    return jsx(todoApp, null)


}
render()