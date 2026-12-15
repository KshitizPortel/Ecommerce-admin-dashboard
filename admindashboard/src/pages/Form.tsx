// import Header from "../components/cards/Forms/Headers/Header"

import Contactform from "../components/Forms/Contactform"
import Signinform from "../components/Forms/Signinform"
import Signupform from "../components/Forms/Signupform"

const Form = () => {
  return (
    <>
    <div className="flex justify-center gap-10 w-full bg-gray-100 p-5 min-h-screen">
      <div className="w-1/2">
        <Contactform/>
      </div>
      <div className="w-1/2 flex flex-col gap-5 ">
      <Signinform/>
      <Signupform/>
      </div>
    </div>
    </>
  )
}

export default Form
