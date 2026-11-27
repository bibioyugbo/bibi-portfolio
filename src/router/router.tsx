import { Route, Routes} from "react-router-dom";
import {dashboardRoutes} from "./route/dashboardRoutes.tsx";
import {LiftTransitionProvider} from "../util/transition/LiftTransition.tsx";

export const Router = () => {
    const routes = [...dashboardRoutes]
    const publicRoute  =  routes.filter(it => !it.metadata.isProtected)
    return(
        <LiftTransitionProvider>
            <Routes>
                {(publicRoute).map(route => <Route key={route.path} path={route.path} element={route.element} />)}
            </Routes>
        </LiftTransitionProvider>
    )
}
