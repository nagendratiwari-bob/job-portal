import React, { useActionState } from 'react'
import Card from '../components/Card'
import Header from '../components/Header';
import { useState } from "react";

function Home ({jobOpenings = [], currentUser, onLogout, savedJobIds=[], onToggleSave }){
 

    const [title, setTitle] = useState('')
    const [selectedType,setSelectedType]=useState('All')
    const [selectedExperince,setSelectedExperince]=useState('All')
    const [showSavedOnly, setShowSavedOnly] =useState(false)

    const filteredJobs = jobOpenings.filter((elem,idx)=>{
        const currentId = String(elem._id ||elem.id || idx)

        const matcheSearch = elem.companyName.toLowerCase().includes(title.toLowerCase()) || 
        elem.post.toLowerCase().includes(title.toLowerCase());

        const matcheType = selectedType==='All' || elem.tag1.toLowerCase()===selectedType.toLowerCase();

        const matcheExperince = selectedExperince==='All' ||
        elem.tag2.toLowerCase()===selectedExperince.toLowerCase();

        const matchesSaved = !showSavedOnly || savedJobIds.includes(currentId)

        return matcheSearch && matcheType && matcheExperince && matchesSaved;
    })

     return(
      <div className='parent'>

         <Header title={title}  setTitle={setTitle} 
         selectedType={selectedType} setSelectedType={setSelectedType} 
         selectedExperince={selectedExperince} setSelectedExperince={setSelectedExperince}
         currentUser={currentUser}
         onLogout={onLogout}
         showSavedOnly={showSavedOnly}
         setShowSavedOnly={setShowSavedOnly}
         savedCount={savedJobIds.length} />


          <div className='card-container'>
        {filteredJobs.map((elem,idx)=>{
             const currentId = elem._id || elem.id || idx;
             const isSaved = savedJobIds.includes(String(currentId));
         return <div key={idx}>
          <Card id={elem._id || elem.id || idx} company={elem.companyName} logo={elem.brandLogo} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}  isSaved={isSaved}
          onToggleSave={onToggleSave}/>
                </div>
        })}
          </div>


      </div>
     )
};

export default Home