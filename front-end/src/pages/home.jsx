import React from "react";

import lo from '../images/quran.jpg';
import img from '../images/iqra.webp';
import img2 from '../images/hidaya-tun-nahw.jpeg';
import img3 from '../images/background_01.jpg'
import img4 from '../images/img4.jpg'

import '../App.css';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from 'react-bootstrap/Carousel';
import { DashboardNav } from "../components/navbar";
import {Header1} from '../components/header'
import {Header2} from '../components/header'
import {Header3} from '../components/header'


import {Title02} from '../components/section-titles'
import {Title03} from '../components/section-titles'
import {Title04} from '../components/section-titles'
import {Title05} from '../components/section-titles'

import {Middle01} from '../components/middle-sections'
import {Middle02} from '../components/middle-sections'
import {Middle03} from '../components/middle-sections'
import {CoursesMain} from '../components/middle-sections'
import { useNavigate } from "react-router-dom";
import { auto } from "@popperjs/core";


export const Home = () => {

const navigate = useNavigate();

const courses = [
    { level: "Maktab-online", title: "Learn the basics", text: "Start your journey with the Quran.", link:"/beginners" },
    { level: "Arabic", title: "Build on your skills", text: "Enhance your knowledge.", link:"/intermediate" },
    { level: "Fiqh", title: "Master the subject", text: "Study of classical texts of jurists.", link:"/advanced" }
  ];

  return (
    <div className="container">
      {/* Navbar */}
      
      <DashboardNav/>
   
      {/* Welcome Section */}
     <Header1/>
        

      {/* Courses Section */}
      <div className="top text-center my-4">
        <h1>Our Featured Courses</h1>
      </div>


    <Carousel  className="my-4" style={{backgroundImage:`url(${img3})`}}>
    <Carousel controls={true}>
   <Carousel.Item>

    
    <img
      className="d-block w-300"
      src={lo}   // first image (quran.jpg)
      alt="Quran"
      style={{ width:300, objectFit: "cover" }}
    />
    <Carousel.Caption className="caption-top">
      <h3  style={{color:"black"}}>Learn Quran</h3>
      <p  style={{color:"black"}}>Start your journey with the holy Quran.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-block w-300"
      src={img2}   // second image (iqra.webp)
      alt="Iqra Foundation"
      style={{width:300, objectFit: "cover" }}
    />
     
    <Carousel.Caption className="caption-top">
      <h3 style={{color:"black"}}>Arabic</h3>
      <p style={{color:"black"}}>Enhance/refine your basic level of Arabic.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-block w-300"
      src="https://www.louayfatoohi.com/wp-content/uploads/110904-meaning-fiqh.jpg" // example external image
      alt="Courses"
      style={{ width:500, objectFit: "cover" }}
    />
    <Carousel.Caption>
      <h3 style={{color:"black"}}>Fiqh</h3>
      <p style={{color:"black", paddingLeft:200}}>Gain a better grasp at jurisprudence of Worship/Transactions</p>
    </Carousel.Caption>
  </Carousel.Item>
  </Carousel>
</Carousel>


      
      <div className="App d-flex flex-wrap gap-3 justify-content-center" style={{backgroundImage:`url(${img3})`}}>
        {courses.map((course, index) => (
          <Card className="text-center shadow-sm" style={{ width: "28rem" }} key={index}>
            <Card.Header>{course.level}</Card.Header>
            <Card.Body>
              <Card.Title>{course.title}</Card.Title>
              <Card.Text>{course.text}</Card.Text>
              <Button  variant="primary" onClick={() => navigate(course.link)}>Learn more</Button>
            </Card.Body>
            <Card.Footer className="text-muted"></Card.Footer>
          </Card>
          
        ))}



      </div>
   
    </div>
  );

}

export function Courses(){
return(
<div className="container">

<DashboardNav/>
<Header1/>
<Title02/>
<CoursesMain/>

</div>

);}

export function Beginners(){
    return(
       <div className="container">
      {/* Navbar */}
     
      <DashboardNav/>
    {/* Welcome Section */}
     <Header2/>
   <Title03/>

    <Middle01/>
      



</div>
      
      

  
    );
  }

export function Intermediate(){
    return(
       <div className="container">
      {/* Navbar */}
      
  
      <DashboardNav/>

      {/* Welcome Section */}
    <Header3/>
   <Title04/>
      {/* Courses Section */}
      <Middle02/>
    </div>
    );
}   

export function Advanced(){
    return(
       <div className="container">
      {/* Navbar */}
      
      <DashboardNav/> 

      {/* Welcome Section */}
      <div className="welcome">
        
          <h1>Welcome to</h1>
          <img src={img} alt="Iqra Logo" style={{ width: 250 }} />
        </div>
{/* Section Title */}
      <Title05/>
      {/* Courses Section */}
      <Middle03/>
        </div>
    );
} 

export function About(){
return (
    <div className="container">
      {/* Navbar */}
    
      <DashboardNav/>
 
      {/* Welcome Section */}
      <div className="welcome">
        
          <h1>About us</h1>
          <img src={img} alt="Iqra Logo" style={{ width: 250 }} />
        </div>
        <p style={{textAlign:"center", fontSize:18}}>Iqra foundation aims to deliver traditional Islamic knowledge to students (Children and Adults alike) <br/> who are unable to attend full time classes due to other occupations. <br/> The Shaykh, has completed his formal education and training in the traditional Islamic Sciences <br/> from the well known seminary situated in Bury, UK. He received ijaazah (permission) in hadeeth <br/> and the other Sciences from scholars of high calibre, including <br/> Shaykh Yusuf Motala (RA), Mufti Shabbir Ahmed, and Shaykh Abdur Raheem Limbada. He holds extensive experience (10+ years) in the field of teaching, <br/> and has expertise in the sciences of Hadeeth/Tafseer/Arabic</p>
        </div>
);}

