import React ,{useState} from 'react'

export default function TextForm(props) {
  const handleUpClick=()=>{
    //console.log("Upper case was clicked");
    let newText=text.toUpperCase();
    setText(newText);
    props.showalert("Text is converted to UpperCase","success");
  }
  const handleLowClick=()=>{
    let newText=text.toLowerCase();
    setText(newText);
    props.showalert("Text is converted to LowerCase","success");
  }
  const handleClearClick=()=>{
    let newText='';
    setText(newText);
    props.showalert("Text is cleared","success");
  }
  const handleOnChange=(event)=>{
    //console.log("On Chnage");
    setText(event.target.value);
  }
  const handleCopy=()=>{
    var text=document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showalert("Copied to Clipboard","success");
  }
  const handleExtraSpaces=()=>{
    let newText=text.split(/[ ]+/);
    setText(newText.join(" "));
  }
  const [text,setText]=useState('');
  //setText('new text');
  return (
    <>
     <div className='container my-3' style={{color: props.mode==='light'?'black':'white'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} style={{backgroundColor: props.mode==='light'?'white':'grey',color:props.mode==='light'?'black':'white'}} onChange={handleOnChange} id="myBox" rows="10"></textarea>
        </div>
        <button className="btn btn-primary" onClick={handleUpClick}>Convert to Upper case</button>
        <button className="btn btn-primary mx-2" onClick={handleLowClick}>Convert to Lower case</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
    </div>
    <div className="container my-3" style={{color: props.mode==='light'?'black':'white'}}>
      <h2>Text Summary</h2>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:'Enter Text in Textbox to Preview'}</p>
    </div>
    </>
   
  )
}
