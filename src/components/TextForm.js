import React,{useState} from 'react'

export default function TextForm(props) {
    const [text,setText] = useState('');
    const handleUpClick = () =>{
        console.log('uppercase was clicked');
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert('UpperCase Converted','success');

    }
    const handleLowerClick = () =>{
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert('LowerCase Converted','success');
    }
    const handleOnChange = (event) =>{
        console.log('handle on change');
        setText(event.target.value) 
    }


    return (
        <>
        <div className='container' style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
            <h2>{props.heading}</h2>
            <div className="mb-3">
                <textarea className="form-control" style={{backgroundColor:props.mode === 'dark' ? 'grey' : 'white',color:props.mode === 'dark' ? 'white' : 'black'}} value={text} onChange={handleOnChange} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert To Uppercase</button>
            <button className="btn btn-danger mx-1" onClick={handleLowerClick}>Conver To Lowercase</button>
        </div>
        <div className="container my-3" style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
            <h2>Your Text Summury</h2>
            <p>{text.split(" ").length} Words and {text.length} Characters</p>
            <p>{0.008 * text.split(" ").length} Read Minutes</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Enter Text To Above Box"}</p>
        </div>

        </>
    )
}
