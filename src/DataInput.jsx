const DataInput = ({name, setName}) => {
    return (
        <>
            <input type="text" placeholder="Enter Your name" onChange={(e)=>setName(e.target.value)}/>
        </>
    )
}
export default DataInput;