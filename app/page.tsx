// @ts-nocheck
'use client';
import { useState, useEffect } from "react";
import { Banner } from "@/components/banner";
import { generateFakeData } from "@/utils/_mockData";

import { Todo } from "@/components/todo";


// function oldSchoolFunction() {

// }

// const newSchoolFunction = () => {

// };


export default function Home() {

  const [todo, updateTodo] = useState("I need to do....")
  const [todos, updateTodoList] = useState([])



  useEffect(()=> {
    async function makeFakeRequest() {


      const result = await generateFakeData();



      updateTodoList(result);
    }

    makeFakeRequest();


  }, [])


  console.log("todos in App is ", todos);
  console.log("\n");

 

  return (
    <div>
      <h1>Hello Raq</h1>
      {todos.map(dataPoint => {
        return <Todo key={`${dataPoint.id}`} id={dataPoint.id} todo={dataPoint.todo}  />
      })}
    </div>
  );
}


/*
 Lecture TODOs:

 [] Explain Components
   [] Explain how to import/export Components

 [] Explain useState Hook
 
 [] Explain useEffect Hook
 
 [] Demo making API Call in useEffect
 
 [] Demo making API Call and saving fetched data use useState Hook

 [] Display rendering a Form
    [] Add onChange handler function to Form
    [] Add onSubmit handler function to Form

*/





/********************************** 
 *
 **********************************
 


 Import/Exporting React Components
 https://react.dev/learn/importing-and-exporting-components


*/
  

