import { FaCheckCircle, FaBookOpen, FaMicrophoneAlt, FaBrain, FaLanguage, FaHeart } from 'react-icons/fa';
import { SiZoom } from 'react-icons/si';

import '../App.css';
import img2 from '../images/hidaya-tun-nahw.jpeg';
import img3 from '../images/maktab_poster.jpg';
import img4 from '../images/ascent_to_felicity.jpg'
import img6 from '../images/qudoori.jpeg'
import img5 from '../images/arabic_books.webp';
import { useNavigate } from 'react-router-dom';
import bimg01 from '../images/background_01.jpg' ;


export  function Middle01(){

return(
<div className="content-row" style={{backgroundImage:'../images/background_01.jpg'}}>
                {/* Left Column */}
                <div className="info-section">
                    <h4 className="middle-section">
                        Primarily aimed at children (5–15), <br />
                        but we cater for all irrespective of age/gender
                    </h4>

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Arabic letters <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Fluent recitation <FaMicrophoneAlt className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Surah/Dua memorization (with meanings) <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Tajweed <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Akhlak/Seerah <FaHeart className="topic-icon" />
                        </li>
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

                {/* Right Column */}
                <div className="image-section">
                    <img className="middle-section" src={img3} alt="no image found" />
                </div>
            </div>
);

}

export  function Middle02(){

return(
    <div>
        <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="middle-section" src={img5} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="middle-section" src={img2} alt="no image found" />
                </div>
    </div>           
                
                <div className="content-row">
                {/* Left Column */}
                <div className="info-section">
                    <h4 className="middle-section">
                        Primarily aimed at children (5–15), <br />
                        but we cater for all irrespective of age/gender
                    </h4>

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Arabic letters <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Fluent recitation <FaMicrophoneAlt className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Surah/Dua memorization (with meanings) <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Tajweed <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Akhlak/Seerah <FaHeart className="topic-icon" />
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

export  function Middle03(){

return(
    <div>
        <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="middle-section" src={img4} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="middle-section" src={img6} alt="no image found" />
                </div>
    </div>           
                
                <div className="content-row">
                {/* Left Column */}
                <div className="info-section">
                    <h4 className="middle-section">
                        Primarily aimed at children (5–15), <br />
                        but we cater for all irrespective of age/gender
                    </h4>

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Arabic letters <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Fluent recitation <FaMicrophoneAlt className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Surah/Dua memorization (with meanings) <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Tajweed <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Akhlak/Seerah <FaHeart className="topic-icon" />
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
        {/* <div className="image-section"style={{backgroundImage:`url(${img3})`}}/> */}
         <div className="image-section">
         <img className="nav-course" src={img3} alt="no image found" onClick={()=>navigate("/beginners")} />
         </div>
   </div>

   <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="nav-course" src={img5} onClick={()=>navigate("/intermediate")} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img2} onClick={()=>navigate("/intermediate")} alt="no image found" />
                </div>
    </div>  

    <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="nav-course" src={img4} onClick={()=>navigate("/advanced")} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img6} onClick={()=>navigate("/advanced")} alt="no image found" />
                </div>
    </div> 


    </div>
);


}