import React from "react";
import Card1 from './Card1';

const FixtureList = ({fixtures}) => {
    
  
    return (
    <div>
       {
        fixtures.map((round, i) => {
        return (
        <Card1 key={i} 
        Rnd={fixtures[i].Rnd} 
        Date={fixtures[i].Date} 
        vs={fixtures[i].vs} 
        H_A={fixtures[i].H_A} 
        Result={fixtures[i].Result}/>
        );
    })

       }

    </div>

    )
}

export default FixtureList;