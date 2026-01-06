import React from 'react'
import linkedin_imgone from '../../Assets/images/Linkedin_imgOne.png'
import linkedin_imgtwo from '../../Assets/images/Linkedin_imgTwo.png'
import icon_one from '../../Assets/images/leadcrm_icon_one.png'
import icon_two from '../../Assets/images/leadcrm_icon_two.png'
import icon_three from '../../Assets/images/leadcrm_icon_three.png'
import icon_four from '../../Assets/images/leadcrm_icon_four.png'
import { RxCross1 } from "react-icons/rx";

const DailyChallenges = () => {
  return (
    <div className='container'>
       <div className='daily-challenges'>
          <h1>Every LinkedIn Prospector faces these daily challenges</h1>
          <div className='row challenges-section '>
            <div className='col-lg-5 challenges-section-left'>
               <img className='linkedin-img' src={linkedin_imgone} alt="" />
               <h3>Without LeadCRM</h3>
               <div className='challenges-section-left-content'>
                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <RxCross1 className='cross_icon'/>
                      </div>
                      <div>
                         <h5>Manual Data Entry <button className='challenges-section-left-content-btn'>3+ Hours wasted daily</button></h5>  
                         <p>Copying LinkedIn contacts to CRM manually plus losing conversation history</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <RxCross1 className='cross_icon'/>
                      </div>
                      <div>
                         <h5>Incomplete Data <button className='challenges-section-left-content-btn'>60% Data Incomplete</button></h5>  
                         <p>LinkedIn profiles missing Email and Phones from 700M+ Database</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <RxCross1 className='cross_icon'/>
                      </div>
                      <div>
                         <h5>No CRM Visibility <button className='challenges-section-left-content-btn'>Zero context available</button></h5>  
                         <p>Can’t see existing CRM contacts when browsing LinkedIn profiles</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <RxCross1 className='cross_icon'/>
                      </div>
                      <div>
                         <h5>Limited Productivity <button className='challenges-section-left-content-btn'>No smart assistance</button></h5>  
                         <p>Writing messages manually plus no AI assistant for reply, Invite or comments.</p>
                      </div>
                  </div>
               </div>
            </div>
             <div className='col-lg-5 challenges-section-right'>
               <img className='linkedin-img' src={linkedin_imgtwo} alt="" />
               <h3>With LeadCRM</h3>
               <div className='challenges-section-right-content'>
                  <div className='d-flex align-items-center gap-3'>
                      <div>
                         <img className='icons_img' src={icon_one} alt="" />
                      </div>
                      <div>
                         <h5>Complete Bi-Directional Sync</h5>  
                         <p>Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                       <img className='icons_img' src={icon_two} alt="" />
                      </div>
                      <div>
                         <h5>700M+ Contacts + Enrichment</h5>  
                         <p>Get verified emails and phone numbers from a vast global database.</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <img className='icons_img' src={icon_three} alt="" />
                      </div>
                      <div>
                         <h5>CRM Overlay on LinkedIn</h5>  
                         <p>See full CRM insights directly on LinkedIn profiles without switching tabs.</p>
                      </div>
                  </div>

                  <div className='d-flex align-items-center gap-3'>
                      <div>
                        <img className='icons_img' src={icon_four} alt="" />
                      </div>
                      <div>
                         <h5>AI Response + Templates + Bulk Exports</h5>  
                         <p>Save time with AI-crafted replies, pre-built templates, and one-click data exports.</p>
                      </div>
                  </div>
               </div>
            </div>
            
          </div>
           <button className='challenge-btn'>Start Using LeadCRM Now</button>
       </div>
    </div>
  )
}

export default DailyChallenges
