import { App } from "../app.js"
import { Render } from "./render.js"

// Router functionality
export const Router = (function () {
    let currentRoute = "/"

    function useRouter() {

        function navigate(path) {
            currentRoute = path
            window.location.hash = path === "/" ? "" : path

            if (typeof Render.render(App) !== 'undefined') {
                Render.render(App)
            }
        }

        function getCurrentRoute() {
            return currentRoute
        }

        return { currentRoute: getCurrentRoute(), navigate }
    }

    // Initialize router
    function initRouter() {
        function updateRoute() {
            const hash = window.location.hash.slice(1) || "/"
            if (hash !== currentRoute) {
                currentRoute = hash
                if (typeof Render.render(App) !== 'undefined') {
                    Render.render(App)
                }
            }
        }

        window.addEventListener('hashchange', updateRoute)
        updateRoute()
    }

    return {
        useRouter,
        initRouter
    }
})()
