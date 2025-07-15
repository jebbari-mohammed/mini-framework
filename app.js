import { useEffect, useRef, useState } from "./framework/hooks.js"
import { jsx } from "./framework/jsx.js"
import { Render } from "./framework/render.js";
import { Router } from "./framework/router.js"

// Initialize router when framework loads
if (typeof window !== 'undefined') {
    setTimeout(Router.initRouter, 0);
}

// creat root element
const jsxRoot = jsx("div", { class: "root" }, '')

const rootElement = Render.createElement(jsxRoot)

document.body.prepend(rootElement)

Render.init(rootElement)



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

    // Toggle all todos
    function toggleAll() {
        const allCompleted = todos.every(todo => todo.completed)
        setTodos(prev => prev.map(todo => ({ ...todo, completed: !allCompleted })))
    }

    // Filter todos based on current route
    const filteredTodos = todos.filter(todo => {
        if (currentRoute === "/active") return !todo.completed
        if (currentRoute === "/completed") return todo.completed
        return true
    })

    const activeTodos = todos.filter(todo => !todo.completed)
    const completedTodos = todos.filter(todo => todo.completed)


    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    // Render individual todo item
    function TodoItem({ todo }) {
        const [editText, setEditText] = useState(todo.text)
        const isEditing = editingId === todo.id

        const isSaving = useRef(false)

        function handleEdit() {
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

        return jsx("li", {
            class: `${todo.completed ? "completed" : ""}${isEditing ? "editing" : ""}`,
            "data-testid": "todo-item"
        },
            jsx("div", { class: "view" },
                jsx("input", {
                    class: "toggle",
                    type: "checkbox",
                    checked: todo.completed,
                    onChange: () => toggleTodo(todo.id)
                }),
                jsx("label", { onDblClick: handleEdit }, todo.text),
                jsx("button", {
                    class: "destroy",
                    onClick: () => deleteTodo(todo.id)
                })
            ),
            isEditing && jsx("input", {
                class: "edit",
                value: editText,
                onKeyDown: handleSave,
                onBlur: handleBlur,
                autoFocus: true
            })
        )
    }

    function Fragment({ children }) {
        return children;
    }

    const vdom = jsx(Fragment, null,

        jsx("section", { class: "todoapp" },
            jsx("header", { class: "header" },
                jsx("h1", null, "todos"),
                jsx("input", {
                    class: "new-todo",
                    placeholder: "What needs to be done?",
                    onKeyDown: handleKeyDown,
                    ref: inputRef
                })
            ),
            ((currentRoute === "/completed" && completedTodos.length > 0) ||
                (currentRoute === "/active" && activeTodos.length > 0) ||
                (currentRoute === "/" && todos.length > 0))
            && jsx("section", { class: "main" },
                jsx("input", {
                    id: "toggle-all",
                    class: "toggle-all",
                    type: "checkbox",
                    checked: todos.length > 0 && todos.every(todo => todo.completed),
                    onChange: toggleAll
                }),
                jsx("label", { for: "toggle-all" }, "Mark all as complete"),
                jsx("ul", { class: "todo-list" },
                    ...filteredTodos.map(todo => TodoItem({ todo }))
                )
            ),
            todos.length > 0 && jsx("footer", { class: "footer" },
                jsx("span", { class: "todo-count" },
                    jsx("strong", null, activeTodos.length),
                    ` item${activeTodos.length !== 1 ? 's' : ''} left`
                ),
                jsx("ul", { class: "filters" },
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
                completedTodos.length >= 0 && jsx("button", {
                    class: "clear-completed",
                    onClick: clearCompleted
                }, "Clear completed")
            )
        ),
        jsx("footer", { class: "info" },
            jsx("p", null, "Double-click to edit a todo"),
            jsx("p", null, "Created by LMOMENYIKIN Team"),
            jsx("p", null, "Part of LMOMENYIKIN")
        ))

    return vdom
}
Render.render(App)