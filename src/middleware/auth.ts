import { AUTH_LOGIN_PATH, isLoginPath, isPublicPath } from "#/lib/auth-paths";
import { createMiddleware } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { redirect } from '@tanstack/react-router'
import { auth } from "#/lib/auth";

export const authMiddleware = createMiddleware({type:"request"}).server(
    async({request, next})=>{
        const { pathname } = new URL(request.url)
        const headers = getRequestHeaders()

        const session = await auth.api.getSession({headers})

        if(isLoginPath(pathname) && session) {throw redirect({to:"/"})}
        
        if(isPublicPath(pathname)) return next();

        if(!session) {throw redirect({ to: AUTH_LOGIN_PATH})}

        return next({context:{session}})
    },
)