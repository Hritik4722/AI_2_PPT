import Loginform from '#/components/auth/login-form'
import { authMiddleware } from '#/middleware/auth'
import { createFileRoute, Link } from '@tanstack/react-router'
import {z} from "zod"
export const Route = createFileRoute('/_auth/login')({
    validateSearch:z.object({
        redirect:z.string().optional()
    }),
    // server : {
    //     middleware: [authMiddleware]
    // },
  component: LoginPage,
})

function LoginPage() {

    const {redirect} = Route.useSearch()

  return (
    <div className='min-h-screen flex items-center justify-center p-4'>
        <div className='w-full max-w-md'>
        {/* logo */}
        <div className='flex flex-col justify-center items-center'>
            <Link to='/' className='no-underline'>
                <img src='/logo.png' className='h-20 w-30 object-contain'/>
            </Link>
            <div className='text-center '>
                <h1 className='font-bold text-2xl'>WELCOME TO PPT.ai</h1>
                <p className='text-muted-foreground text-sm mt-1'>Sign in to Start</p>
            </div>
        </div>

        {/* login form */}
        <Loginform redirectTo={redirect}/>
        </div>
    </div>
  )
}
