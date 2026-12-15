type singlecardprops={
  title:string,
  length:number
}
const Singlecard = ({title,length}:singlecardprops) => {
  return (
    <>
        <div className="w-60 m-4 flex flex-col items-start justify-center font-bold text-2xl bg-blue-100 rounded p-5 h-40 gap-2">
            <h1>{title}</h1>
            <p>Total: {length}</p>
            <div className="flex justify-between text-sm">
                <p>Total views</p>
                <p> 0.43% incr</p>
            </div>
        </div>
    </>
  )
}

export default Singlecard
