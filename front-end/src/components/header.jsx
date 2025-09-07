import '../App.css';
import vid01 from '../videos/quran.mp4'
import vid02 from '../videos/maktab.mp4'
import vid03 from '../videos/quran2.mp4'
import vid04 from '../videos/fiqh.mp4'
import img from '../images/iqra.webp'

export const Header1 = () => {

return(
    
    <div className="video-header">
         <video autoPlay muted loop playsInline className="background-video">
            <source src={vid01} type="video/mp4" />
         </video>
      
      <div className="header-content">
       
        <h3 style={{position:"absolute", top:80, marginLeft:60}}>Where learning never ends</h3>
       
        <h1>Welcome to</h1>
       
         
          <img src={img} alt="Iqra Logo" style={{ width: 300 }} />
            <p style={{color:"black"}}> "Recite and climb (the ranks of paradise) and recite in a slow, measured rythymic manner, the way you used to recite as such in the world <b/> <p>-The Holy Prophet </p> </p>
        </div>
    </div>
    
);
}


export const Header2 = () => {

return(
    <div className="video-header">
         <video autoPlay muted loop playsInline className="background-video">
            <source src={vid02} type="video/mp4" />
         </video>
      
      <div className="header-content">
       
        <h3 style={{position:"absolute", top:80, marginLeft:60}}>Where learning never ends</h3>
       
        <h1>Welcome to</h1>
       
         
          <img src={img} alt="Iqra Logo" style={{ width: 300 }} />
            <p style={{color:"black"}}> "Recite and climb (the ranks of paradise) and recite in a slow, measured rythymic manner, the way you used to recite as such in the world <b/> <p>-The Holy Prophet </p> </p>
        </div>
    </div>
);
}


export const Header3= () => {

return(
    <div className="video-header">
         <video autoPlay muted loop playsInline className="background-video">
            <source src={vid03} type="video/mp4" />
         </video>
      
      <div className="header-content">
       
        <h3 style={{position:"absolute", top:80, marginLeft:60}}>Where learning never ends</h3>
       
        <h1>Welcome to</h1>
       
         
          <img src={img} alt="Iqra Logo" style={{ width: 300 }} />
            <p style={{color:"black"}}> "Recite and climb (the ranks of paradise) and recite in a slow, measured rythymic manner, the way you used to recite as such in the world <b/> <p>-The Holy Prophet </p> </p>
        </div>
    </div>
);
}


export const Header4= () => {

return(
    <div className="video-header">
         <video autoPlay muted loop playsInline className="background-video">
            <source src={vid04} type="video/mp4" />
         </video>
      
      <div className="header-content">
       
        <h3 style={{position:"absolute", top:80, marginLeft:60}}>Where learning never ends</h3>
       
        <h1>Welcome to</h1>
       
         
          <img src={img} alt="Iqra Logo" style={{ width: 300 }} />
            <p style={{color:"black"}}> "Recite and climb (the ranks of paradise) and recite in a slow, measured rythymic manner, the way you used to recite as such in the world <b/> <p>-The Holy Prophet </p> </p>
        </div>
    </div>
);
}


export const Header5= () =>{
  return(
 <div className="welcome text-white text-center">
        <h1 className="display-4 fw-bold">About Us</h1>
        <img src={img} alt="Iqra Logo" style={{ width: 250 }} />
        <p className="about-text mt-3">
          Iqra Foundation aims to deliver traditional Islamic knowledge to students (children and adults alike) 
          who are unable to attend full-time classes due to other occupations. We began with a small sized class of only 4 students who wished to enhance their basic level of Arabic and now wish to expand our services to a larger audience of interested, dedicated, and students eager to learn.
          The Shaykh has completed his formal education and training in the traditional Islamic Sciences 
          from the well-known seminary situated in Bury, UK. He received ijāzah (permission) in ḥadīth 
          and the other Sciences from scholars of high calibre, including Shaykh Yusuf Motala (RA), 
          Mufti Shabbir Ahmed, and Shaykh Abdur Raheem Limbada. 
          He holds extensive experience (10+ years) in teaching and has expertise in the sciences of 
          Ḥadīth, Tafsīr, and Arabic.
        </p>
      </div>
  );
}