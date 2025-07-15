import { DOMDiff } from "./dom-diff.js"
import { resetHookIndices } from "./hooks.js"
import { VirtualDOM } from "./virtual-dom.js"

// Renderer implementation
export const Render = (function () {
    let renderCount = 0
    let currentVDOM = null
    let currentRealDOM = null

    let rootElement = null

    function init(root) {
        rootElement = root
    }

    function render(App) {
        renderCount++

        resetHookIndices()

        if (!rootElement) return

        // Generate new Virtual DOM
        const newVDOM = VirtualDOM.createVirtualNode(App())

        console.log(newVDOM);

        if (!currentVDOM || !currentRealDOM) {
            rootElement.innerHTML = ''
            if (Array.isArray(newVDOM)) {
                currentRealDOM = document.createDocumentFragment()
                newVDOM.forEach(vnode => {
                    const el = VirtualDOM.createRealElement(vnode)
                    currentRealDOM.appendChild(el)
                })
            } else {
                currentRealDOM = VirtualDOM.createRealElement(newVDOM)
            }
            rootElement.appendChild(currentRealDOM)
            currentVDOM = newVDOM
        } else {

            console.log(currentRealDOM);
            
            DOMDiff.diffVirtualDOM(currentVDOM, newVDOM[0], currentRealDOM)
            currentVDOM = newVDOM
        }
    }

    function createElement(node) {
        // This function is now primarily for backward compatibility
        // The Virtual DOM system uses createRealElement instead
        return VirtualDOM.createRealElement(VirtualDOM.createVirtualNode(node))
    }

    return {
        init,
        render,
        createElement
    }
})()
