import React from "react"
import "./index.css"
class Decoration extends React.Component{
  render(){
    const Messager1 ={
     color:"dark green",
     backgroundColor:"green",
     borderRadius:"4px",
     padding:"10px",
     fontFamily:"Arial",
     float:"left",
     marginLeft:"20px",
     marginRight:"20px",
    width:"50px"
    };
     const Messager2 ={
     color:"dark green",
     backgroundColor:"beige",
     borderRadius:"4px",
     padding:"10px",
     fontFamily:"Arial",
     float:"right",
     width:"50px"
    };
    return(
      <div>
        <h3 style={Messager1}>Hey</h3>
        <h3 style={Messager2}>Hi</h3> <br />
        <p className="Messager3">this is a despacito test for css</p>
      </div>
    )
  }
}

export default Decoration