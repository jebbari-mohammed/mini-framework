// Hooks implementation

import { App } from "../app.js"
import { Render } from "./render.js"

let states = []
let stateIndex = 0
let refs = []
let refIndex = 0
let effects = []
let effectIndex = 0

function useState(initialValue) {
    const currentIndex = stateIndex
    states[currentIndex] = states[currentIndex] !== undefined ? states[currentIndex] : initialValue

    function setState(newValue) {
        states[currentIndex] = typeof newValue === 'function' ? newValue(states[currentIndex]) : newValue
        // Import render from main framework
        if (typeof Render.render(App) !== 'undefined') {
            Render.render(App)
        }
    }

    stateIndex++
    return [states[currentIndex], setState]
}

function useRef(initialValue) {
    const currentIndex = refIndex

    if (!refs[currentIndex]) {
        refs[currentIndex] = { current: initialValue }
    }

    refIndex++
    return refs[currentIndex]
}

function useEffect(callback, dependencies) {
    const oldDependencies = effects[effectIndex]
    let hasChanged = true

    if (oldDependencies) {
        hasChanged = dependencies.some((dep, i) => !Object.is(dep, oldDependencies[i]))
    }

    if (hasChanged) {
        setTimeout(callback, 0)
    }

    effects[effectIndex] = dependencies
    effectIndex++
}

function resetHookIndices() {
    stateIndex = 0
    effectIndex = 0
    refIndex = 0
}


export { useState, useEffect, useRef, resetHookIndices }