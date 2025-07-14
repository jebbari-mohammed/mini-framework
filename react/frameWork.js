
const simpleSite = (function () {
    const states = []
    let stateIndex = 0

    function useState(initialValue) {
        const currentIndex = stateIndex
        if (states[currentIndex] === undefined) {
            states[currentIndex] = initialValue
        }
        function setState(newValue) {
            states[currentIndex] = newValue
            render()
        }

        stateIndex++
        return [states[currentIndex], setState]

    }

    let refs = []
    let refIndex = 0

    function useRef(initialValue) {
        const currentIndex = refIndex

        if (!refs[currentIndex]) {
            refs[currentIndex] = { current: initialValue }
        }
      
        refIndex++
        return refs[currentIndex]
    }
    let effects = []
    let effectIndex = 0

    function useEffect(callback, dependencies) {
        const oldDependencies = effects[effectIndex]
        let hasChange = true
        if (oldDependencies) {
            hasChange = dependencies.some((dep, i) => !Object.is(dep, oldDependencies[i]))
        }
        if (hasChange) {
            setTimeout(callback, 0)
        }
        effects[effectIndex] = dependencies
        effectIndex++
    }
    function jsx(tag, props, ...children) {
        if (typeof tag == "function") {
            return tag({ ...props, children })
        }
        return { tag, props: props || {}, children }

    }
    function createElement(node) {
        if (typeof node === "string" || typeof node === "number") {
            return document.createTextNode(String(node))
        }
        const element = document.createElement(node.tag)
        for (let [name, value] of Object.entries(node.props)) {
            if (name.startsWith("on") && typeof value === "function") {
                element[name.toLocaleLowerCase()] = value
            } else if (name === "className") {
                element.className = value
            } else if (name === "id") {
                element.id = value
            } else if(name == "ref"){
                value.current = element
            }else{
            
                element.setAttribute(name, value)
            }
        }

        for (let child of node.children.flat()) {
            if (typeof child === "string" || typeof child === "number") {
                element.appendChild(document.createTextNode(String(child)))
            } else {
                element.appendChild(createElement(child))
            }
        }
        return element
    }
    function render() {
        stateIndex = 0
        effectIndex = 0
        const root = document.getElementById("root")
        root.innerHTML = ""

        const app = App()
        root.appendChild(createElement(app))


    }
    return { useState,useRef, useEffect, jsx, createElement, render };


})()
const { useState,useRef, useEffect, jsx, createElement, render } = simpleSite




// function app() {
//     const [count, setCount] = simpleSite.useState(0)
//     const [name,setName] = simpleSite.useState("stive")

//     setCount(count + 1)
//     setName("jhon")
//     console.log(count,name);


// }

// app()
// app()







