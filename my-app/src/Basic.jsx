import {useState,useEffect} from "react";
function Basic() {
    const [data, setData] = useState(null);

    useEffect(()=>{
        async function getApp(){
            try{
                const response=await fetch("https://jsonplaceholder.typicode.com/posts/1");
                const data=await response.json();
                console.log(data);
                setData(data)
            }
            catch(error){
                console.log("Error fetching data:", error);
            }
        }
        getApp();
    },[data])
    return(
        <>
        <h1>Basic</h1>
        <p>{
        data &&<p>
        {
            data.title
        }
        {data.id}
        </p>
        }</p>
        </>
    )
}
export default Basic