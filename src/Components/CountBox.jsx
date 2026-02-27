 import React from 'react';
 
 const CountBox = () => {
    return (
        <div>
            
            
              {/* box */}
      <div className="grid grid-cols-3 gap-3 my-[80px]">
        <div className="rounded-md p-7 flex justify-center flex-col text-white h-[250px] bg-gray-500">
          <h1 className="font-bold text-4xl">pending</h1>
          <p className="text-3xl">0</p>
        </div>
        <div className="rounded-md p- flex justify-center flex-col text-white h-[250px]  bg-pink-800">
          <h1 className="font-bold text-4xl">Sumited</h1>
          <p className="text-3xl">0</p>
        </div>
        <div className="rounded-md p-7 flex justify-center flex-col text-white h-[250px] bg-purple-600">
          <h1 className="font-bold text-4xl">reveaw</h1>
          <p className="text-3xl">0</p>
        </div>
      </div>

        </div>
    );
 };
 
 export default CountBox;