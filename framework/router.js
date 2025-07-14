// Router functionality
export const Router = (function() {
    let currentRoute = "/"

    function useRouter() {

        function navigate(path) {
            currentRoute = path
            window.location.hash = path === "/" ? "" : path

            if (typeof render !== 'undefined') {
                render()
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
                if (typeof render !== 'undefined') {
                    render()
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
