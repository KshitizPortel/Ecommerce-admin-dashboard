
import Personalnfoform from "../components/settings/Personalnfoform"
import Uploadphoto from "../components/settings/Uploadphoto"


const Settings = () => {
  return (
    <>
      <div className="bg-gray-100 flex gap-10 p-5">
          <div className="w-1/2">
              <Personalnfoform/>
          </div>
          <div className="w-1/2">
              <Uploadphoto/>
          </div>
      </div>
    </>
  )
}

export default Settings
