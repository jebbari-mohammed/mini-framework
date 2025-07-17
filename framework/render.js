import { DOMDiff } from "./dom-diff.js"
import { resetHookIndices } from "./hooks.js"
import { VirtualDOM } from "./virtual-dom.js"

// Renderer implementation
export const Render = (function () {
    let renderCount = 0
    let currentVDOM = null
    let currentRealDOM = null

    let rootElement = document.body

    

    function render(App) {
        renderCount++

        resetHookIndices()

        if (!rootElement) return

        const [jsxBody, footer, aside] = App()


        // Generate new Virtual DOM
        const newVDOM = VirtualDOM.createVirtualNode(jsxBody)


        if (!currentVDOM || !currentRealDOM) {
            rootElement.innerHTML = ''
            currentRealDOM = VirtualDOM.createRealElement(newVDOM)
            const footerDOM = VirtualDOM.createRealElement(VirtualDOM.createVirtualNode(footer))
            const asideDOM = VirtualDOM.createRealElement(VirtualDOM.createVirtualNode(aside))

            rootElement.append(currentRealDOM, footerDOM, asideDOM)
            currentVDOM = newVDOM
        } else {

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
        render,
        createElement
    }
})()
