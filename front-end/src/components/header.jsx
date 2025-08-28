import '../App.css';
import vid01 from '../videos/quran.mp4'
import vid02 from '../videos/maktab.mp4'
import vid03 from '../videos/quran2.mp4'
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