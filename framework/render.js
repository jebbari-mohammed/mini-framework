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

        


        if (!currentVDOM || !currentRealDOM) {
            // Initial render - create everything from scratch
            rootElement.innerHTML = ''
            currentRealDOM = VirtualDOM.createRealElement(newVDOM)
            rootElement.appendChild(currentRealDOM)
            currentVDOM = newVDOM
        } else {
            // Subsequent renders - use Virtual DOM diffing
            // This automatically updates only changed elements!
            DOMDiff.diffVirtualDOM(currentVDOM, newVDOM, currentRealDOM)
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
