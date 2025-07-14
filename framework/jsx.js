// JSX implementation

export function jsx(tag, attrs, ...children) {
    if (typeof tag === "function") {
        return tag({ ...attrs, children })
    }
    return { tag, attrs: attrs || {}, children }
}
 

