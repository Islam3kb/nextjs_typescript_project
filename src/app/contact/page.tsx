import { Meteors } from "@/components/ui/meteors";

function page() {
  return (
    <div className="relative flex h-screen  flex-col items-start justify-center items-center overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 px-4 py-8 shadow-xl m-auto">
      <div className="m-auto flex flex-col items-center w-full lg:px-[23rem] sm:px-0 md:px-[5rem] lg:my-4 fixed mt-8">
        <h1 className="relative sm:text-xl md:text-2xl  z-50 mb-4 lg:text-6xl font-bold text-white text-center lg:my-6">
          Contact Us
        </h1>

        <p className="relative z-50 mb-4 text-base font-normal text-slate-500  flex text-center ">
          We're here to help with any questions about our project, programs, or
          events.React out and let us know how we can assist you in your musical
          journey.
        </p>
        <input
          type="email"
          placeholder="Your email address"
          className="px-2 py-2 w-[15rem] sm:w-[20rem] md:w-[35rem] lg:w-2xl lg:py-3  border-1 border-gray-500 rounded-[10px] bg-black flex  justify-self-start outline-none my-4"
        />
        <textarea
          placeholder="Your message"
          rows={4}
          className="px-2 py-2 w-[15rem] sm:w-[20rem] md:w-[35rem] lg:w-2xl lg:py-3  border-1 border-gray-500 rounded-[10px] bg-black flex  justify-self-start outline-none resize-none  "
        ></textarea>

        <button className="rounded-lg border  px-4 py-1 bg-blue-800 mt-4 lg:px-8 lg:py-2 font-bold cursor-pointer">
          Send Message
        </button>
      </div>

      {/* Meaty part - Meteor effect */}
      <Meteors number={200} />
    </div>
  );
}

export default page;
