// Virtual DOM implementation
export const VirtualDOM = (function () {

    function createVirtualNode(node) {

        if (Array.isArray(node)) {
            return node
                .flat()
                .filter(child => child !== null && child !== undefined)
                .map(createVirtualNode)
        }


        if (typeof node === 'string' || typeof node === 'number') {
            return {
                type: 'TEXT_NODE',
                value: String(node)
            }
        }

        if (!node || !node.tag) {
            return {
                type: 'TEXT_NODE',
                value: ''
            }
        }

        return {
            type: 'ELEMENT_NODE',
            tag: node.tag,
            attrs: node.attrs || {},
            children: node.children.flat().filter(child => child !== null && child !== undefined).map(createVirtualNode)
        }
    }

    function createRealElement(vNode) {
        if (vNode.type === 'TEXT_NODE') {
            return document.createTextNode(vNode.value)
        }

        const element = document.createElement(vNode.tag)

        // Handle attributes
        for (let [name, value] of Object.entries(vNode.attrs || {})) {
            if (name.startsWith('on') && typeof value === 'function') {
                const eventName = name.slice(2).toLowerCase()
                element.addEventListener(eventName, value)
            } else if (name === "ref" && value) {
                value.current = element
            } else if (name === "checked" || name === "selected") {
                element[name] = Boolean(value)
            } else if (name === "value") {
                element.value = value || ""
            } else if (name === "autoFocus") {
                if (value) {
                    setTimeout(() => element.focus(), 0)
                }
            } else {
                element.setAttribute(name, value)
            }
        }

        // Handle children
        for (let child of vNode.children || []) {
            element.appendChild(createRealElement(child))
        }

        return element
    }

    return {
        createVirtualNode,
        createRealElement
    }
})()
