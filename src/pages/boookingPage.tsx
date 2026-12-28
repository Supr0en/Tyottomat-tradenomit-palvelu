import React from "react";
import { Link } from "react-router";
import MapGrid from "../components/mapGrid";
import type { Booking } from "../helpers/types";

export default function BookingPage() {
   const [jobs, setJobs] = React.useState<string[]>([])
   const [newJob, setNewJob] = React.useState<string>("");
   const [address, setAddress] = React.useState<string>("");
   const [date, setDate] = React.useState<string | undefined>();
   const [timeline, setTimeline ] = React.useState<{start: string, end: string}>({start: "", end: ""});
   const [email, setEmail] = React.useState<string>("");
   const [booking, setBooking] = React.useState<Booking>({jobs: [], address: "", date: "", timeline: {start: "", end: "" }, email: ""});
   const addJob = () => {
      const trimmed = newJob.trim();
      if (!trimmed) return;
      setJobs((prev) => [...prev, trimmed]);
      setBooking(prev => ({ ...prev, jobs: jobs}))
      setNewJob("");
   }
   const handleKeyDownJob = (event: React.KeyboardEvent) => {
      if (event.key === "Enter") {
         event.preventDefault();
         addJob();
      }
   };
   const addAddress = () => {
      const trimmed = address.trim();
      if (!trimmed) return;
      setBooking(prev => ({...prev, address: trimmed}))
   }
   const handleKeyDownAddress = (event: React.KeyboardEvent) => {
      if (event.key === "Enter") {
         event.preventDefault();
         addAddress();
      }
   };
   const handleSubmitBooking = async (event: React.FormEvent) => {
      event?.preventDefault();
      try {
         const response = await fetch('http://localhost:8000/submit-booking', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(booking),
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
         <h1 className="text-2xl">Send a job request</h1>
         <Link className="font-bold" to="/">Back to homepage</Link>
         <div className="flex justify-center">
            <form className="flex flex-col p-2 border-2 w-106 justify-center" onSubmit={handleSubmitBooking}>
               <h3 className="text-2xl font-bold text-center">Book job(s)</h3>
               <label>Required job(s)</label>
               <div className="border-2 p-1 w-100 rounded">
                  <div className="flex flex-wrap gap-2">
                     {[...jobs.entries()].map(([i, job]) => (
                        <p className="border-2 rounded px-2" key={i}>{job}</p>
                     ))}
                  </div>
                  <div className="flex justify-between my-2">
                     <input type="text" placeholder="Shovel snow" value={newJob} onChange={event => setNewJob(event.target.value)} onKeyDown={handleKeyDownJob} />
                     <input type="button" onClick={addJob} value="add job" className="border-2 rounded px-2" />
                  </div>

               </div>
               <label>Address *</label>
               {booking.address.length == 0 ?
                  <div className="flex border-2 p-1 w-100 rounded justify-between">
                     <input required type="text" value={address} placeholder="Address here" onChange={event => setAddress(event.target.value)} onKeyDown={handleKeyDownAddress} />
                     <input type="button" onClick={addAddress} value="Add Address" className="border-2 rounded px-2" />
                  </div> :
                  <div>
                     <label>Pick areas to be cleaned</label>
                     <MapGrid cols={10} rows={5} />
                  </div>
               }
               <label>Date*</label>
               <input required className="border-2 p-1 w-100 rounded" type="date" onChange={event => setBooking(prev => ({...prev, date: event.target.value}))}/>
               <label>Time window</label>
               <div className="w-100 gap-4">
                  <input className="border-2 p-1 w-48 rounded mr-2" type="time" onChange={event => setBooking(prev => ({...prev, timeline: {...prev.timeline, start: event.target.value}}))} />
                  <input className="border-2 p-1 w-48 rounded" type="time" onChange={event => setBooking(prev => ({ ...prev, timeline: {...prev.timeline, end: event.target.value}}))}/>
               </div>
               <label>Email* (used to send confirmation message)</label>
               <input required className="border-2 p-1 w-100 rounded" type="email" onChange={event => setEmail(event.target.value)} />
               <div className="pt-2 flex w-100">
                  <label>Are tools provided by customer</label><input className="ml-2" type="checkbox" />
               </div>
               <input className="border-2 p-1 w-50 rounded mx-25 mt-2" type="submit" value="Submit job request" />
            </form>
         </div>
      </>
   )
}
