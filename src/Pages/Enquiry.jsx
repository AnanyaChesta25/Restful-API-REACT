


const Enquiry = (props) =>{

  const Enquiry_style={
       
        color:props.color,
        border :"2px solid red",
        borderRadius:"30px",
        boxShadow:"0 0 10px red",
        fontSize:"40px",
        padding:"2rem",
        width:"50vw",
        textAlign:"center"

    }

    return <div style={Enquiry_style}>
        This is Enquiry Page.
    </div>
}

export default Enquiry;