import React from 'react'

const CourseCard = ({headline, subheadline, contenttext, item, onClick}) => {
  return (
    <>
    <div className="courseCard" onClick={onClick}>
        <h2 className="course-headline">{headline}</h2>
        <h3 className="course-sub-headline">{subheadline}</h3>
        <div className="course-content">
            <span className="course-text">{contenttext}</span>
            {/* <div className="divider"></div>     */}
        </div>
        {/* <button className="btn">Läs Mer</button> */}
    </div>

     
    </>
  )
}

export default CourseCard