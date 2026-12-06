import React from 'react';
import {Link} from "react-router-dom"

const Card = (props)=>{
    const id = props.id;
    return(
        <div className='card'>
           <div>
             <div className='top'>
                <img src={props.logo}/>
                <button
                      type="button"
                      className={props.isSaved ? "save-btn saved" : "save-btn"}
                      onClick={() => props.onToggleSave(id)}>                    
                      {props.isSaved ? "Saved ✓" : "Save"}
                </button>
            </div>
            <div className='center'>
                <h3>{props.company} <span>{props.date}</span></h3>
                <h2>{props.post}</h2>
                <div className='tag'>
                    <h4>{props.tag1} </h4>
                    <h4>{props.tag2}</h4>
                </div>
            </div>
           </div>
            <div className='bottom'>
                <div>
                  <h3>{props.pay}</h3>
                  <p>{props.location}</p>
                </div>
                <Link to={`/jobs/${id}`}>
                <button>Apply Now</button>
                </Link>
            </div>
        </div>
    )
}

export default Card