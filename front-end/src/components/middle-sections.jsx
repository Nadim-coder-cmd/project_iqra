import { FaCheckCircle, FaBookOpen, FaMicrophoneAlt, FaBrain, FaLanguage, FaHeart,FaCalendarAlt,FaClock,FaMoneyBillWave,FaPray, FaUssunnah } from 'react-icons/fa';
import { SiZoom } from 'react-icons/si';

// import '../App.css';

import img1 from '../images/maktab_poster.jpg';
import img2 from '../images/arabic_books.webp';
import img3 from '../images/hidaya-tun-nahw.jpeg';
import img4 from '../images/ascent_to_felicity.jpg'
import img5 from '../images/qudoori.jpeg'

import {useState} from 'react'
import { useNavigate } from 'react-router-dom';
// import bimg01 from '../images/background_01.jpg' ;


export  function Middle01(){
const navigate=useNavigate();
return(
<div className="content-row" style={{backgroundImage:'../images/background_01.jpg'}}>
                {/* Left Column */}
                return (
        <div className="content-row">
            {/* Left Column */}
            <div className="info-section">
                <h4 className="middle-section">
                    Primarily aimed at children (5–15), <br /> but we cater for all irrespective of age/gender
                </h4>
                <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                <ul className="learning-list">
                    <li><FaCheckCircle className="check-icon" /> Arabic letters <FaLanguage className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Fluent recitation <FaMicrophoneAlt className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Surah/Dua memorization <FaBookOpen className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Tajweed <FaBrain className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Akhlak/Seerah <FaHeart className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Live Zoom sessions <SiZoom className="topic-icon" /></li>
                </ul>
            </div>

            {/* Middle Column - Program Details */}
            <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">October 5, 2025</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Mon–Fri, 5:00–7:00 PM</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$40/month</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/registration')}>Register Now</button>
            </div>

            {/* Right Column - Image */}
            <div className="image-section">
                <img className="middle-section" src={img1} alt="Program visual" />
            </div>
        </div>
    </div>
    );

}

export  function Middle02(){
const [isOpen, setIsOpen] = useState(false);
const [isOpen2, setIsOpen2] = useState(false);
const navigate=useNavigate();
return(
    <div>
        <div className="content-row">
        <div className="program-wrapper">
          <h2 className="program-title" onClick={()=> setIsOpen(!isOpen)}>Arabic I - Beginners
            <span className={`dropdown-arrow ${isOpen ? "open" : ""}`}>
          ▼
        </span>
        </h2>
        {isOpen && (
        <div className="content-row">
                {/* Right Column */}
                
                
                <div className="program-column"> 
                 
                 <div className="program-image-wrapper">
                    <img className="program-header-image" src={img2} alt="no image found" />
                </div>

                <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">October 5, 2025</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Mon 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$40/month</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/registration')}>Learn More</button>
            </div>
        </div>
    </div>              
        )}        
     </div>
    
    
      <div className="program-wrapper">
          <h2 className="program-title" onClick={()=> setIsOpen2(!isOpen2)}>Arabic II - Intermediate
            <span className={`dropdown-arrow ${isOpen2 ? "open" : ""}`}>
          ▼
        </span>
          </h2>
        
        {isOpen2 && (
               <div className="program-column">
                <div className="program-image-wrapper">
                    <img className="program-header-image" src={img3} alt="no image found" />
                </div>
                  
                  <div className="program-details-card" style={{marginLeft:75}}>
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">October 5, 2025</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Tue 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/registration')}>Learn More</button>
            </div>
     </div>           
        )}
    </div>             
 </div>            
                
                
                
                <div className="content-row">
                {/* Left Column */}
                <div className="info-section">
                    

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Arabic Vocabulary <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Sentence Structure <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Key Terminologies <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Grammar rules <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Love for Arabic language
                             <FaHeart className="topic-icon" />
                        </li>
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live/interactive Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

            </div>
</div>


);

}

export  function Middle03(){
const [isOpen, setIsOpen] = useState(false);
const [isOpen2, setIsOpen2] = useState(false);
const navigate=useNavigate();
return(
    <div>
       <div className="fiqh-headers">
        <h2 className="program-title">Fiqh I - Beginners
            
        </h2>

         <h2 className="program-title">Fiqh I - Intermediate</h2>
        </div>
    
        
        <div className="content-row">
                {/* Right Column */}
                
                
                <div className="image-section">
                    <img className="middle-section" src={img4} alt="no image found" />
                </div>

                 <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">October 5, 2025</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Wed 7:00-8:00 PM</span>
                </div>
                 <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/registration')}>Learn More</button>
               </div>

                <div className="image-section">
                    <img className="middle-section" src={img5} alt="no image found" />
                </div>

                 <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">October 5, 2025</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Thu 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/registration')}>Learn More</button>
            </div>
        </div>           
                
                <div className="content-row">
                {/* Left Column-Ascent to felicity */}
                <div className="info-section">
                    

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Islamic Fundamentals <FaUssunnah className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Salah<FaPray className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Sawm <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Zakah  <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Haj <FaHeart className="topic-icon" />
                        </li>
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>


                  {/* Right Column-Qudoori */}
                <div className="info-section">
                    

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Simplified Classical Texts of Jurists <FaUssunnah className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules pretaining to worship<FaPray className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules Pretaining to Transactions <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Nikaah/Divorce  <FaBrain className="topic-icon" />
                        </li>
                      
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

            </div>
</div>


);

}

export function CoursesMain(){
    const navigate= useNavigate();
return(

    <div>
    <div className="content-row"> 
        {/* <div className="image-section"style={{backgroundImage:`url(${img1})`}}/> */}
         <div className="image-section">
         <img className="nav-course" src={img1} alt="no image found" onClick={()=>navigate("/maktab")} />
         </div>
   </div>

   <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="nav-course" src={img2} onClick={()=>navigate("/arabic")} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img3} onClick={()=>navigate("/arabic")} alt="no image found" />
                </div>
    </div>  

    <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="nav-course" src={img4} onClick={()=>navigate("/fiqh")} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img5} onClick={()=>navigate("/fiqh")} alt="no image found" />
                </div>
    </div> 


    </div>
);


}

export function Middle05(){
    const navigate=useNavigate();
    return(
        <div>
<div className="section">
        <h2 className="section-title">Our Vision</h2>
        <p className="section-text">
          At Iqra Foundation, our vision is to make traditional Islamic education accessible to Muslims 
          around the world — especially those who are unable to dedicate full-time hours to study due to 
          work, family, or other responsibilities. We aim to create flexible, high-quality educational 
          programs that allow individuals to deepen their understanding of the traditional Islamic Sciences without compromising 
          their daily obligations. We plan to start with both basic/intermediate courses in Arabic and Fiqh (Islamic Jurisprudence) for those with little or no knowledge whatsoever
          and for those who wish to futher their existing basic kowledge in these two subjects. See <a onClick={() => navigate("/courses")} style={{ cursor: "pointer", color: "#0d6efd", textDecoration: "underline" }}>Courses Page</a> for more details
        </p>
      </div>

      {/* Future Plans Section */}
      <div className="section alt-bg">
        <h2 className="section-title">Future Plans</h2>
        <p className="section-text">
          Looking ahead, based on progress and outcome of students and their interests, we plan to expand our offerings by introducing more 
          structured/advanced online courses in subjects of Tafseer/Hadith/Aqeedah, short 1-3 days crash courses on selected readings, and other programs inshallah.
          We are also working towards partnerships with other educational institutions/social services to broaden our reach and support community-based learning 
          hubs for those who prefer hybrid learning models.
        </p>
      </div>
    </div>
    );
}