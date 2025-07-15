import React from "react";
import './index.css';
import {Fragment} from 'react';

const Card = ({ Rnd, Date, vs, H_A, Result}) => {
 
    return (
        <Fragment>
        <div className="container tc bg-washed-red dib br3 ma2 grow bw-2 shadow-5">     
            <div>
                <h2>{Rnd}</h2>
                <h2>{Date}</h2>
                <h2>{vs}</h2>
                <p>{H_A}</p>
                <p>{Result}</p>
            </div>       
        </div>
        </Fragment>
    );
}

export default Card;
