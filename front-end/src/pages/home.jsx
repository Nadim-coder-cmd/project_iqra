import React from "react";

import img1 from '../images/quran.jpg';

import img2 from '../images/hidaya-tun-nahw.jpeg';
import img3 from '../images/background_01.jpg'
import img4 from '../images/fiqh1.jpg'


import '../App.css';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from 'react-bootstrap/Carousel';

import { DashboardNav } from "../components/navbar";

import {Header1} from '../components/header'
import {Header2} from '../components/header'
import {Header3} from '../components/header'
import {Header4} from '../components/header'
import {Header5} from '../components/header'


import {Title01} from '../components/section-titles'
import {Title02} from '../components/section-titles'
import {Title03} from '../components/section-titles'
import {Title04} from '../components/section-titles'
import {Title05} from '../components/section-titles'

import {Middle01} from '../components/middle-sections'
import {Middle02} from '../components/middle-sections'
import {Middle03} from '../components/middle-sections'
import {CoursesMain} from '../components/middle-sections'
import {Middle05} from '../components/middle-sections'

import {useNavigate} from "react-router-dom";



export const Home = () => {

const navigate = useNavigate();

const courses = [
    { level: "Maktab-online", title: "Learn the basics", text: "Start your journey with the Quran.", link:"/maktab" },
    { level: "Arabic", title: "Build on your skills", text: "Enhance your knowledge.", link:"/arabic" },
    { level: "Fiqh", title: "Master the subject", text: "Study of classical texts of jurists.", link:"/fiqh" }
  ];

  return (
    <div className="container-fluid px-0">
      {/* Navbar */}
      
      <DashboardNav/>
   
      {/* Welcome Section */}
     <Header1/>
        

      {/*  Section Title */}
      <Title05/>

       {/*  Featured courses display */}
    <Carousel  className="my-4" style={{backgroundImage:`url(${img3})`}}>
    <Carousel controls={true}>
   <Carousel.Item>

    
    <img
      className="d-bimg1ck w-300"
      src={img1}   // first image (quran.jpg)
      alt="Quran"
      style={{ width:300, objectFit: "cover" }}
    />
    <Carousel.Caption className="caption-top">
      <h3  style={{coimg1r:"black"}}>Learn Quran</h3>
      <p  style={{coimg1r:"black"}}>Start your journey with the holy Quran.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-bimg1ck w-300"
      src={img2}   // second image (iqra.webp)
      alt="Iqra Foundation"
      style={{width:300, objectFit: "cover" }}
    />
     
    <Carousel.Caption className="caption-top">
      <h3 style={{coimg1r:"black"}}>Arabic</h3>
      <p style={{coimg1r:"black"}}>Enhance/refine your basic level of Arabic.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-bimg1ck w-300"
      src={img4} // example external image
      alt="Courses"
      style={{ width:500, objectFit: "cover" }}
    />
    <Carousel.Caption>
      <h3 style={{coimg1r:"black"}}>Fiqh</h3>
      <p style={{coimg1r:"black", paddingLeft:200}}>Gain a better grasp at jurisprudence of Worship/Transactions</p>
    </Carousel.Caption>
  </Carousel.Item>
  </Carousel>
</Carousel>


      
      <div className="course-cards d-flex flex-wrap justify-content-center gap-4 py-5">
  {courses.map((course, index) => (
    <Card key={index} className="custom-card shadow-lg border-0" style={{ width: '22rem' }}>
      <Card.Header className="custom-card-header text-color text-center">
        <h5 className="mb-0">{course.level}</h5>
      </Card.Header>
      <Card.Body className="custom-card-body d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="text-dark">{course.title}</Card.Title>
          <Card.Text className="text-secondary">{course.text}</Card.Text>
        </div>
        <Button variant="dark" onClick={() => navigate(course.link)} className="mt-3">
          Program Details
        </Button>
      </Card.Body>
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
<Title01/>
<CoursesMain/>

</div>

);}

export function Maktab(){
    return(
       <div className="container">
      {/* Navbar */}
     
    <DashboardNav/>
    {/* Welcome Section */}
     <Header2/>
     <Title02/>

     <Middle01/>
      



</div>
      
      

  
    );
  }

export function Arabic(){
    return(
       <div className="container">
      {/* Navbar */}
      
  
      <DashboardNav/>

      {/* Welcome Section */}
    <Header3/>
   <Title03/>
      {/* Courses Section */}
      <Middle02/>
    </div>
    );
}   

export function Fiqh(){
    return(
       <div className="container">
      {/* Navbar */}
      
      <DashboardNav/> 

      {/* Welcome Section */}
      <Header4/>
    {/* Section Title */}
      <Title04/>
      {/* Courses Section */}
      <Middle03/>
        </div>
    );
} 

export function About(){
  
return (
  
    <div className="container-fluid px-0">
      {/* Navbar */}
      <DashboardNav />

      {/* Welcome Section */}
      <Header5/>

      {/* Our Vision Section */}
      <Middle05/>
      </div>
  );
}

