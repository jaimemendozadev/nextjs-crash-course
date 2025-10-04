'use client';
import { useState } from "react";

export const Todo = ({id, todo}) => {

    const [myName, updateName] = useState("Bob");

    



    return (
        <div className="border p-4">
            <p className="text-2xl">{id}</p>
   
            <p className="text-2xl">{todo}</p>
            
        </div>
    )

}


