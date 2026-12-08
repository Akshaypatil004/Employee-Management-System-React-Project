import React from 'react'

const CreateTask = () => {
  return (
    <div className="mt-10 p-5 rounded bg-[#1C1C1C] ">
        <form className="flex flex-wrap w-full items-start justify-between">
          <div className="w-1/2">
            <div className="mb-1 mt-1">
              <h3 className="font-semibold text-gray-300 mb-0.5">Task Title</h3>
              <input className=" text-sm w-4/5 px-2 py-1 rounded outline-none bg-transparent border border-gray-400" type="text" placeholder="Make a UI design" />
            </div>

            <div className="mb-1 mt-1" >
              <h3 className="font-semibold text-gray-300 mb-0.5">Date</h3>
              <input className="text-sm w-4/5 px-2 py-1 rounded outline-none bg-transparent border border-gray-400" type="date" />
            </div>

            <div className="mb-1 mt-1">
              <h3 className="font-semibold text-gray-300 mb-0.5">Assign To</h3>
              <input  className="text-sm w-4/5 px-2 py-1 rounded outline-none bg-transparent border border-gray-400" type="text" placeholder="employee name" />
            </div>

            <div className="mb-1 mt-1">
              <h3 className="font-semibold text-gray-300 mb-0.5">Category</h3>
              <input  className="text-sm w-4/5 px-2 py-1 rounded outline-none bg-transparent border border-gray-400" type="text" placeholder="desing, dev , etc" />
            </div>
          </div>

          <div className="w-2/5 flex flex-col items-start">
            <h3 className="font-semibold text-gray-300 mb-0.5">Description</h3>
            <textarea
              className="w-full h-44 text-sm py-1 px-2 rounded outline-none bg-transparent border border-gray-400"
              placeholder="Detailed description of task(MAX 500 words)"
            ></textarea>
            <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">Create Task</button>
          </div>

          
        </form>
      </div>
  )
}

export default CreateTask
