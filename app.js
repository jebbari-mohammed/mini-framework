import { useEffect, useRef, useState } from "./framework/hooks.js"
import { jsx } from "./framework/jsx.js"
import { Render } from "./framework/render.js";
import { Router } from "./framework/router.js"

// HTML entity escaping to prevent XSS
function escapeHtml(str) {
    const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#x27;",
        "/": "&#x2F;"
    };
    return str.replace(/[&<>"'/]/g, m => map[m]);
}

// Initialize router when framework loads
if (typeof window !== 'undefined') {
    setTimeout(Router.initRouter, 0);
}


export function App() {

    const [todos, setTodos] = useState([])
    // const [filter, setFilter] = useState("all")
    const [editingId, setEditingId] = useState(null)
    const inputRef = useRef()
    const { currentRoute, navigate } = Router.useRouter()

    // Handle adding new todos
    function handleKeyDown(e) {
        if (e.key === "Enter" && e.target.value.trim() && e.target.value.trim().length >= 2) {
            const newTodo = {
                id: Date.now(),
                text: e.target.value.trim(),
                completed: false
            }
            setTodos(prev => [...prev, newTodo])
            e.target.value = ""
        }
    }

    // Toggle todo completion
    function toggleTodo(id) {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ))
    }

    // Delete todo
    function deleteTodo(id) {
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    // Edit todo
    function editTodo(id, newText) {
        setTodos(prev => prev.map(todo => {
            if (todo.id === id) {
                return { ...todo, text: newText }
            } else {
                return todo
            }
        }

        ))
        setEditingId(null)
    }

    // Clear completed todos
    function clearCompleted() {
        setTodos(prev => prev.filter(todo => !todo.completed))
    }

    // Filter todos based on current route
    const filteredTodos = todos.filter(todo => {
        if (currentRoute === "/active") return !todo.completed
        if (currentRoute === "/completed") return todo.completed
        return true
    })

    console.log(filteredTodos);
    

    // Toggle all todos
    function toggleAll() {
        const allCompleted = filteredTodos.every(todo => todo.completed)
        setTodos(prev => prev.map(todo => ({ ...todo, completed: !allCompleted })))
    }

    const activeTodos = todos.filter(todo => !todo.completed)
    const completedTodos = todos.filter(todo => todo.completed)

    function handelFocus(e) {
        if (currentRoute !== "/") {
            setTimeout(() => {
                e.target.blur()
            }, 0)
        }

    }

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    // Render individual todo item
    function TodoItem({ todo }) {
        const [editText, setEditText] = useState(todo.text)
        const isEditing = editingId === todo.id

        const isSaving = useRef(false)

        function handleEdit() {
            console.log(1111);

            setEditingId(todo.id)
            setEditText(todo.text)
        }


        function handleSave(e) {
            if (e.key === "Enter" && e.target.value.trim().length > 2) {
                isSaving.current = true
                editTodo(todo.id, e.target.value.trim())
                setEditingId(null)
            }
        }

        function handleBlur() {

            if (isSaving.current) {
                isSaving.current = false
                return
            }

            if (editText.trim()) {
                editTodo(todo.id, editText.trim())
                setEditingId(null)
            }
        }


        function inputComponent({ toggleTodo, deleteTodo, handleEdit, handleSave, handleBlur, handelFocus, todo, editText, isEditing }) {
            if (isEditing) {

                return jsx("div", { class: "view" },
                    jsx("div", {
                        class: "input-container",
                    },
                        jsx("input", {
                            class: "new-todo",
                            id: "todo-input",
                            type: "text",
                            "data-testid": "text-input",
                            value: editText,
                            onKeyDown: handleSave,
                            onBlur: handleBlur,
                            autoFocus: true,
                        },),
                        jsx("label", { class: "visually-hidden", for: "todo-input" })
                    ))
            } else {
                return jsx("div", { class: "view" },
                    jsx("input", {
                        class: "toggle",
                        type: "checkbox",
                        "data-testid": "todo-item-toggle",
                        checked: todo.completed,
                        onChange: () => toggleTodo(todo.id),
                        onfocus: (e) => handelFocus(e, todo.id)
                    }),
                    jsx("label", { "data-testid": "todo-item-label", onDblClick: handleEdit }, escapeHtml(todo.text)),
                    jsx("button", {
                        class: "destroy",
                        "data-testid": "todo-item-button",
                        onClick: () => deleteTodo(todo.id)

                    })
                )


            }
        }


        return jsx("li", {
            class: `${todo.completed ? "completed" : ""}`,
            "data-testid": "todo-item",
        },
            jsx(inputComponent, {
                toggleTodo,
                deleteTodo,
                handleEdit,
                handleSave,
                handleBlur,
                handelFocus,
                todo,
                editText,
                isEditing
            }),

        )
    }




    function ClearCompletedButton({ completedTodos, onClick }) {

        if (completedTodos.length > 0) {
            return jsx("button", {
                class: "clear-completed",
                onClick: onClick
            }, "Clear completed")
        } else {
            return jsx("button", {
                class: "clear-completed",
                disabled: "",
                onClick: onClick
            }, "Clear completed")
        }


    }

    // aside component ------------------------------------------------------------------------------------------------


    const aside = jsx("aside", { class: "learn" },
        jsx("header", null,
            jsx("h3", null, "MINI REACT"),
            jsx("span", { class: "source-links" },
                jsx("h5", null, "Source:"),
                jsx("a", { href: "https://learn.zone01oujda.ma/git/mojebbari/mini-framework" }, "source")
            ),
            jsx("hr", null),
            jsx("blockquote", { class: "quote speech-bubble" },
                jsx("p", null, "Mini-Framework is a lightweight JavaScript library for building interactive user interfaces. Its core principles are simplicity, performance, and modularity. Simply define your components using JSX-like syntax and our framework will efficiently update the DOM when your application state changes. Built with a virtual DOM diffing algorithm, custom hooks system, and hash-based routing, it provides a familiar development experience while maintaining a small footprint and fast rendering."),
                jsx("footer", { class: "slide-footer" },
                   
                    jsx("h5", null, "            Make by:"),
                    jsx("a", { href: "https://learn.zone01oujda.ma/git/ajebbari" }, "@ajebbari"),
                    jsx("a", { href: "https://learn.zone01oujda.ma/git/mojebbari" }, "@mojebbari"),
                    jsx("a", { href: "https://learn.zone01oujda.ma/git/ajemi" }, "@ajemi"),
                    jsx("a", { href: "https://learn.zone01oujda.ma/git/sohachimi" }, "@sohachimi")
                )
            ),
            jsx("hr", null),
            jsx("h4", null, "Official Resources"),
            jsx("ul", null,
                jsx("li", null, jsx("a", { href: "https://learn.zone01oujda.ma/git/mojebbari/mini-framework" }, "Quickstart")),
                jsx("li", null, jsx("a", { href: "https://learn.zone01oujda.ma/git/mojebbari/mini-framework" }, "Documentation"))
            )
        )
    );

    const footer = jsx("footer", { class: "info" },
        jsx("p", null, "Double-click to edit a todo"),
        jsx("p", null, "Created by LMOMENYIKIN Team"),
        jsx("p", null, "Part of LMOMENYIKIN")
    )

    const vdom = jsx("section", { class: "todoapp", id: "root" },
        (window.location.hash.startsWith("#/") || window.location.hash === "") && jsx("header", { class: "header", "data-testid": "header" },
            jsx("h1", null, "todos"),
            jsx("div", { class: "input-container" },
                jsx("input", {
                    class: "new-todo",
                    id: "todo-input",
                    type: "text",
                    "data-testid": "text-input",
                    placeholder: "What needs to be done?",
                    onKeyDown: handleKeyDown,
                    ref: inputRef
                }),
                jsx("label", {
                    class: "visually-hidden",
                    for: "todo-input"
                }, "New Todo Input")
            )
        ),
        
        ((currentRoute === "/completed" && completedTodos.length > 0) ||		     
        (currentRoute === "/active" && activeTodos.length > 0) ||		
        ((currentRoute.startsWith("/") && currentRoute != "/active" && currentRoute != "/completed") && todos.length > 0))			
        && jsx("main", { class: "main", "data-testid": "main" },
            jsx("div", { class: "toggle-all-container" },
                jsx("input", {
                    id: "toggle-all",
                    class: "toggle-all",
                    type: "checkbox",
                    "data-testid": "toggle-all",
                    checked: todos.length > 0 && todos.every(todo => todo.completed),
                    onChange: toggleAll
                }),
                jsx("label", { class: "toggle-all-label", for: "toggle-all" }, "Toggle All Input")
            ),
            jsx("ul", { class: "todo-list", "data-testid": "todo-list" },
                ...filteredTodos.map(todo => TodoItem({ todo }))
            )
        ),
          (todos.length > 0 && currentRoute.startsWith("/")) && jsx("footer", { class: "footer", "data-testid": "footer" },
            jsx("span", { class: "todo-count" }, `${activeTodos.length} item${activeTodos.length !== 1 ? 's' : ''} left`
            ),
            jsx("ul", { class: "filters", "data-testid": "footer-navigation", },
                jsx("li", null,
                    jsx("a", {
                        class: currentRoute === "/" ? "selected" : "",
                        href: "#/",
                        onClick: (e) => { e.preventDefault(); navigate("/") }
                    }, "All")
                ),
                jsx("li", null,
                    jsx("a", {
                        class: currentRoute === "/active" ? "selected" : "",
                        href: "#/active",
                        onClick: (e) => { e.preventDefault(); navigate("/active") }
                    }, "Active")
                ),
                jsx("li", null,
                    jsx("a", {
                        class: currentRoute === "/completed" ? "selected" : "",
                        href: "#/completed",
                        onClick: (e) => { e.preventDefault(); navigate("/completed") }
                    }, "Completed")
                )
            ),
            jsx(ClearCompletedButton, { completedTodos: completedTodos, onClick: clearCompleted })
        )
    )



    return [vdom, footer, aside];
}
Render.render(App)