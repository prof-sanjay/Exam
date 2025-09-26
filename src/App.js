import React from 'react';
import {useState} from 'react';
function App() {
  const[tuition,setTuition]=useState(0);
  const[dis,setDis]=useState(0);
  const[hostel,setHostel]=useState(0);
  const[dress,setDress]=useState(0);
  const[activity,setActivity]=useState(0);
  const[dop,setDop]=useState("");
  const[ldop,setLdop]=useState("2025-10-10");
  const[standard,setStandard]=useState(0);
  const[dis1,setDis1]=useState(0);
  const[total,setTotal]=useState(0);
  const[percent,setPercent]=useState(0);
  const[feedis,setFeedis]=useState(0);
  const[finalfee,setFinalfee]=useState(0);

  function calculate(){
    let vtuition=tuition;
    let vstandard=standard;
    let vactivity=0.1*tuition;
    let vdress;
    let vhostel;
    let vdop=new Date(dop);
    let vldop=new Date(ldop);
    let dif=(vldop-vdop)/(1000*60*60*24)
    if(dif<0){
      alert("The Date of Registration is Expired")
    }
    if(standard>=1 && standard<=3){
      vdress=3000
      vhostel=5000
    }
    else if(standard>=4 && standard<=6){
      vdress=5000
      vhostel=8000
    }
    else{
      vdress=10000
      vhostel=10000
    }
  let vtotal=vtuition+vhostel+vdress+vactivity;
  setDis((vtuition));
  setDis1((vstandard));
  setActivity((vactivity));
  setHostel((vhostel));
  setDress((vdress));
  setTotal((vtotal));
  }

  function chkdis(){
    let vtotal=total;
    let vpercent;
    if(vtotal>=1000 && vtotal<=4000){
      vpercent=0.05;
    }
    else if(vtotal>=4001 && vtotal<=6000){
      vpercent=0.12;
    }
    else if(vtotal>=6001 && vtotal<=8000){
      vpercent=0.17;
    }
    else if(vtotal>=8001 && vtotal<=40000){
      vpercent=0.21;
    }
    vtotal=vtotal-(vtotal*vpercent);
    console.log(vtotal)
    setPercent(vpercent);
    setFeedis(vtotal);
  }


  function displayamount(){
    let vtotal=feedis;
    let vldop=new Date(ldop);
    let vdop=new Date(dop);
    let dif=(vldop-vdop)/(1000*60*60*24);
    let fine;
    dif=Number(dif);

    if(dif<30){
      fine=0.06*feedis;
    }
  
    else if(dif>=31 && dif<60){
      fine=0.12*feedis;
    }
    else if(dif>60){
      fine=0.21*feedis;
    }
  vtotal=vtotal+fine;
  setFinalfee(vtotal);
  }
  
  return (
    <>
    <div>
      <h1>Fee Calculator</h1>
      <label htmlFor='tuition'>Tuition Fee: </label>
      <input type='text' onChange={(e)=>setTuition(Number(e.target.value))} /><br/>
      <label htmlFor='tuition'>Standard: </label>
      <input type='text' onChange={(e)=>setStandard(Number(e.target.value)  )} /><br/>
      <label htmlFor='tuition'>Date: </label>
      <input type='date' onChange={(e)=>setDop(e.target.value)} /><br/>
      <button onClick={calculate}>Calculate</button>
      <h3>Tuition Fee: {dis}</h3>
      <h3>Standard: {dis1}</h3>
      <h3>Activity Fee: {activity}</h3>
      <h3>Hostel Fee: {hostel}</h3>
      <h3>Dress Fee: {dress}</h3>
      <h3>Total Fee: {total}</h3>
    </div>
    <div>
    <button onClick={chkdis}>Check Discount</button>
    <h3>Discount: {percent}</h3>
    <h3>Fee with Discount: {feedis}</h3>
    </div>
    <div>
      <button onClick={displayamount}>Check Payment and display amount</button>
      <h3>Fine: {finalfee}</h3>
    </div>
    </>
  );
}

export default App;
