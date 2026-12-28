import { Link } from "react-router";
import React from "react";
import type { Login } from "../helpers/types"
export default function LoginPage() {
   const [login, setLogin] = React.useState<Login>({firstName: "", secondName: "", email: "", address: "", file: null })
   const handleSubmitLogin = async (event: React.FormEvent) => {
      event?.preventDefault();
      try {
         const response = await fetch('http://localhost:8000/submit-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(login),
         })
         const data = await response.json()
         if (!response.ok) {
            console.log(data.error)
            return
         }
         console.log(data)
         return data
      } catch (error) {
         console.error('booking failed: ', error);
      }
   }
   return (
      <>
         <h1 className="text-2xl">Apply to be a jobless tradenomi</h1>
         <Link className="font-bold" to="/">Back to homepage</Link>
         <div className="flex justify-center">
            <form className="flex flex-col p-2 border-2 w-106 justify-center" onSubmit={handleSubmitLogin}>
               <h3 className="text-2xl font-bold text-center">Apply to be jobless-tradenomi</h3>
               <label>First name*</label>
               <input className="border-2 p-1 w-100 rounded" id="fname" type="text" value={login.firstName} placeholder="Write your name" onChange={(event) => setLogin(prev => ({...prev, firstName: event.target.value}))} />
               <label>Second name*</label>
               <input className="border-2 p-1 w-100 rounded" type="text" value={login.secondName} placeholder="Write your second name" onChange={(event) => setLogin(prev => ({...prev, secondName: event.target.value}))} />
               <label>Email*</label>
               <input className="border-2 p-1 w-100 rounded" type="text" value={login.email} placeholder="Email address" onChange={(event) => setLogin(prev => ({...prev, email: event.target.value}))} />
               <label>Address*</label>
               <input className="border-2 p-1 w-100 rounded" type="text" value={login.address} placeholder="Address" onChange={(event) => setLogin(prev => ({...prev, address: event.target.value}))} />
               <label>Prove of tradenomi studies</label>
               <input className="border-2 p-1 w-100 rounded" type="file" onChange={(event) => setLogin(prev => ({...prev, file: event.target.files?.[0] ?? null}))} />
               <input className="border-2 p-1 w-50 rounded mx-25 mt-2" type="submit" value="Submit application" />
            </form>
         </div>
      </>
   )
}
