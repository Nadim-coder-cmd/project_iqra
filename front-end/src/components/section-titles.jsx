import img1 from '../images/kutub.png'
export function Title05(){
     return(
          <div
  className="section-title2 text-center py-5"
  style={{
    backgroundImage:`url(${img1})`,
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
    color: 'white',
  }}
>
  <h1 className="display-5 fw-bold">🌟 Our Featured Courses 🌟</h1>
  <p className="lead">Explore our curated programs to begin or grow your Islamic learning journey.</p>
</div>

     );
}

export function Title01(){
     return(
    
     <div className="section-title-enhanced">
    <h2 className="section-title-enhanced-text">Our Courses/Services</h2>
    </div>
     );
}

export function Title02() {
    return (
        <div className="section-title-enhanced">
            <h2 className="title-text-enhanced">📚 Maktab Online Program</h2>
            <p className="subtitle-text">Flexible. Affordable. Meaningful.</p>
        </div>
    );
}


export function Title03(){
     return(
   
     <div className="section-title-enhanced">
    <h2 className="title-enhanced-text">📚 Arabic</h2>
     <p className="subtitle-text">Flexible. Affordable. Meaningful.</p>
    </div>
     );
}

export function Title04(){
     return(
     <div className="section-title-enhanced">
    <h2 className="stitle-enhanced-text">📚 Fiqh</h2>
    <p className="subtitle-text">Flexible. Affordable. Meaningful.</p>

    </div>
     );
}

