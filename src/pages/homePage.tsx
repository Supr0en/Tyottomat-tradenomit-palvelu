import { Link } from "react-router";

export default function HomePage() {
   return (
      <>
         <div className="flex justify-center p-5"><p className="border-2 p-10">Tervetuloa työttömien tradenomien palveluihin, meiltä voit palkata tradenomeja jotka ovat palkattomia.</p></div>

         <div className="flex gap-10 justify-center">
            <div className="block min-w-80 border-2 border-black p-5 items-center">
               <div className="m-2">
                  <h2 className="text-xl font-bold">Customers requirements</h2>
               </div>
               <div className="ml-5 pb-5">
                  <ul className="list-disc">
                     <li>Sinulla on työ jonka pitää saada tehdyksi.</li>
                     <li>Haluat auatta työtöntä tradenomia.</li>
                  </ul>
               </div>
               <Link to="/book-a-job" className="border-2 p-2 m-5 rounded">Palkkaa Tradenomi</Link>
            </div>
            <div className="block min-w-80 min-h-60 border-2 border-black p-5 items-center">
               <div className="m-2">
                  <h2 className="text-xl font-bold">Jobseekers requirements</h2>
               </div>
               <div className="ml-5 pb-5">
                  <ul className="list-disc">
                     <li>Tradenomi tutkinnon omaava tai opiskelija</li>
                     <li>Asut pääkaupunki seudulla.</li>
                     <li>Halu tehdä hyvää yhteiskunnassa.</li>
                  </ul>
               </div>
               <Link to="/sign-up"className="border-2 p-2 mx-5 rounded">Ilmoittaudu palkattavaksi</Link>
            </div>
         </div>
      </>
   )
}
