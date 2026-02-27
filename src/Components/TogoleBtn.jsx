import React from "react";
const btns = ["All", "pending", "Sumited", "reveaw"];
const TogoleBtn = ({ togolestatus, settogolestatus }) => {
  return (
    <div>
      {/* btn */}
      <div className=" flex justify-end gap-3 my-3">
        {btns.map((btn) => {
          return (
            <button
              onClick={() => settogolestatus(btn)}
              className={`px-3 py-1 fond-Semibold text-purple-500 rounded-l-md ${togolestatus == btn && "bg-purple-500 text-white"}`}>
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TogoleBtn;
