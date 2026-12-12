import { useState,useEffect } from "react";
export default function StaleDemo() {   
    const [count,setCount]=useState(0)

    useEffect(()=>{
        const id=setInterval(()=>{
            console.log("counter in interval",count)
            setCount(count=>count+1)
            return ()=>{
                clearInterval(id)
            }
        },1000)



    },[])


    useEffect(()=>{
        const handleResize=()=>{
            console.log("counter in resize",window.innerHeight)
        }
        window.addEventListener("resize",handleResize)
        return (()=>{   
            window.removeEventListener("resize",handleResize)
        })
    },[])


   


return <h1>{count}</h1>}