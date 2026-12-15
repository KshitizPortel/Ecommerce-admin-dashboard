

const Contactform = () => {
  return (
    <>
    <form>
        <div className="bg-white rounded p-5">
      <h1 className="font-bold text-2xl">Contact Form</h1>
      <div className="flex gap-5 mt-4">
        <div>
            <label
            className="font-semibold"
            htmlFor="fname">First Name</label>
            <input
            className="border border-gray-200 rounded outline-none p-2 " 
            type="text" id="fname" placeholder="Enter your firstname"/>
        </div>
        <div>
            <label
            className="font-semibold"
            htmlFor="lname">Last Name</label>
            <input
            className="border border-gray-200 rounded outline-none p-2 " 
            type="text" id="fname" placeholder="Enter your lastname"/>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-1 ">
        <label 
        className="font-semibold"
        htmlFor="email">Email</label>
        <input 
        className="border border-gray-200 rounded p-2 w-full "
        type="email" placeholder="Enter your email address"/>
      </div>
      <div className="mt-4 flex flex-col gap-1 ">
        <label 
        className="font-semibold"
        htmlFor="text">Subject</label>
        <input 
        className="border border-gray-200 rounded p-2 w-full "
        type="email" placeholder="Enter your subject"/>
      </div>
      <div className="flex mt-4 gap-2 flex-col">
        <label htmlFor="messaage">Message</label>
        <textarea 
        className="border border-gray-200 rounded w-full h-40"
        placeholder="Type your message"
        >
        </textarea>
      </div>

        <div className="mt-4">
            <button
            className="w-full bg-blue-600 text-white font-bold cursor-pointer rounded p-2"
             type="submit">Submit</button>
        </div>
    </div>
    </form>
    </>
  )
}

export default Contactform
