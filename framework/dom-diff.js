import { VirtualDOM } from "./virtual-dom.js"

// DOM Diffing implementation
export const DOMDiff = (function () {
    let diffCount = 0

    function diffAttributes(oldAttrs, newAttrs, element) {
        const allKeys = new Set([...Object.keys(oldAttrs || {}), ...Object.keys(newAttrs || {})])

        for (let key of allKeys) {
            const oldValue = oldAttrs?.[key]
            const newValue = newAttrs?.[key]

            if (key.startsWith('on')) {
                // Always remove old event and add new event
                const eventName = key.slice(2).toLowerCase()
                if (oldValue) {
                    element.removeEventListener(eventName, oldValue)
                }
                if (typeof newValue === 'function') {
                    element.addEventListener(eventName, newValue)
                }
                continue
            }
            if (oldValue !== newValue) {
                if (newValue === undefined) {
                    // Remove attribute
                    if (key === "ref") {
                        // Handle ref removal if needed
                    } else if (key === "checked" || key === "selected") {
                        element[key] = false
                        element.removeAttribute(key)
                    } else if (key === "value") {
                        element.value = ""
                    } else if (key === "class") {
                        element.className = ""
                    } else {
                        element.removeAttribute(key)
                    }
                } else {
                    // Add or update attribute
                    if (key === "ref" && newValue) {
                        newValue.current = element
                    } else if (key === "checked" || key === "selected") {
                        element[key] = Boolean(newValue)
                        if (Boolean(newValue)) {
                            element.setAttribute(key, "")
                        } else {
                            element.removeAttribute(key)
                        }
                    } else if (key === "value") {
                        element.value = newValue || ""
                    } else if (key === "autoFocus") {
                        if (newValue) {
                            setTimeout(() => element.focus(), 0)
                        }
                    } else if (key === "class") {
                        element.className = newValue || ""
                    } else {
                        element.setAttribute(key, newValue)
                    }
                }
            } else {
                // Always sync checked and class even if value is the same (for controlled components)
                if (key === "checked") {
                    element.checked = Boolean(newValue)
                }
                if (key === "class") {
                    element.className = newValue || ""
                }
            }
        }
    }

    function diffChildren(oldChildren, newChildren, parentElement) {
        const maxLength = Math.max(oldChildren.length, newChildren.length)

        for (let i = 0; i < maxLength; i++) {
            const oldChild = oldChildren[i]
            const newChild = newChildren[i]
            const childElement = parentElement.childNodes[i]

            if (!oldChild && newChild) {
                // Add new child
                const newElement = VirtualDOM.createRealElement(newChild)
                parentElement.appendChild(newElement)
            } else if (oldChild && !newChild) {

                // Remove old child
                if (childElement) {
                    parentElement.removeChild(childElement)
                    i--
                }
            } else if (oldChild && newChild) {
                // Diff existing child
                if (childElement) {
                    diffVirtualDOM(oldChild, newChild, childElement)
                }
            }
        }

        // parentElement.innerHTML = ''
        // for (let newChild of newChildren) {
        //     const newElement = VirtualDOM.createRealElement(newChild)
        //     parentElement.appendChild(newElement)
        // }

    }

    function diffVirtualDOM(oldVNode, newVNode, realElement) {
        diffCount++

        // If both are text nodes
        if (oldVNode.type === 'TEXT_NODE' && newVNode.type === 'TEXT_NODE') {
            if (oldVNode.value !== newVNode.value) {
                realElement.textContent = newVNode.value

            }
            return
        }

        // If node types are different, replace entirely
        if (oldVNode.type !== newVNode.type || oldVNode.tag !== newVNode.tag) {
            const newElement = VirtualDOM.createRealElement(newVNode)
            realElement.parentNode.replaceChild(newElement, realElement)
            return
        }

        // If same element type, diff attributes and children
        if (oldVNode.type === 'ELEMENT_NODE') {
            diffAttributes(oldVNode.attrs, newVNode.attrs, realElement)
            diffChildren(oldVNode.children || [], newVNode.children || [], realElement)
        }
    }

    return {
        diffVirtualDOM,
        diffAttributes,
        diffChildren
    }
})()
