 import React from 'react';
 import { useState } from "react";
import TogoleBtn from './TogoleBtn';
import CountBox from './CountBox';
 const Issusmanesganement = () => {
    const [togolestatus, settogolestatus] = useState("ALL");
  console.log(togolestatus);
    return (
        <div>
            
{/* box */}
<CountBox></CountBox>

      {/* btn */}

       <TogoleBtn
        togolestatus={togolestatus}
        settogolestatus={settogolestatus}></TogoleBtn>
        </div>
    );
 };
 
 export default Issusmanesganement;