import { authClient } from "#/lib/auth-client";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react"
import { toast } from "sonner";
import { Button } from "../ui/button";



export default function Loginform({redirectTo}:{redirectTo?:string}){
   const navigate = useNavigate()
   const [isSubmitting, setIssubmitting] = useState<"github" | "google" | null>(null);

   const handleSocial = async(provider:"github" | "google")=>{
        try {
            setIssubmitting(provider)
            await authClient.signIn.social({
                provider,
                fetchOptions:{
                    onSuccess:()=>{
                      toast.success("Logged in Successfully");
                      navigate({to:"/"})
                    },
                    onError:({error})=>{
                        toast.error(error.message || "Failed to Login");
                        setIssubmitting(null);
                    }
                }
            })
        } catch (error) {
             toast.error("Failed to Login, try again");
             setIssubmitting(null);
        }
   }
    return(
        <div className="space-y-4 flex flex-col items-center justify-center mt-4">
            <Button 
            variant="outline" 
            className="w-full h-full rounded-xl gap-3 p-2"
            onClick={()=>{handleSocial('github')}}
            disabled={isSubmitting !== null}
            >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="currentColor"
                aria-hidden="true"
                >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />  
            </svg>
                {isSubmitting === "github"? "Redirecting..." : "Continue with Github" }
            </Button>

            <div className="my-4 w-full border-t border-gray-300"/>
            <p className="text-xs text-muted-foreground">By signing you agree to Terms and Service</p>
        </div>
    )
}