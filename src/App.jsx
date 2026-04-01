import React from "react";
import Card from "./components/Card";
import User from "./components/User";

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    post: "Software Development Engineer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$25/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://cdn2.hubspot.net/hubfs/53/image8-2.jpg",
    companyName: "Google",
    post: "Frontend Developer",
    datePosted: "2 weeks ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    post: "Backend Engineer",
    datePosted: "1 week ago",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$40/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    post: "iOS Developer",
    datePosted: "3 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://i.ytimg.com/vi/GV3HUDMQ-F8/maxresdefault.jpg",
    companyName: "Netflix",
    post: "Cloud Engineer",
    datePosted: "10 weeks ago",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://mailmeteor.com/logos/assets/PNG/Microsoft_Logo_512px.png",
    companyName: "Microsoft",
    post: "Software Engineer",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTebmljEurgrbmbdcXTZrY46Cd9icRfi_10KQ&s",
    companyName: "Tesla",
    post: "Data Analyst Intern",
    datePosted: "6 days ago",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$20/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSih1BOW-ixALxbCqkqsIYve1txy9cSqikVjQ&s",
    companyName: "Uber",
    post: "Full Stack Developer",
    datePosted: "8 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU-0sgMITwNqzwWbNZfDxjhGmmje755YgLHQ&s",
    companyName: "Airbnb",
    post: "UI/UX Designer",
    datePosted: "2 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-1.jpg?width=662&height=441&name=adobe-logo-1.jpg",
    companyName: "Adobe",
    post: "DevOps Engineer",
    datePosted: "3 weeks ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  }
];
  return (
    <div className="parent">
     { jobOpenings.map((el,idx)=>{
      return(

         <div key={idx}>
            <Card logo={el.brandLogo} name={el.companyName} post={el.post} datePosted={el.datePosted} tag1={el.tag1} tag2={el.tag2} pay={el.pay} location={el.location}/>
         </div>
      )
     })}
    </div>
  );
};  

export default App;
