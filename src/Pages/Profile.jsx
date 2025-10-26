

const Profile = (props) => {
    
    const Profile_style={
       
        color:props.color,
        border :"2px solid blue",
        borderRadius:"30px",
        boxShadow:"0 0 10px blue",
        fontSize:"40px",
        padding:"2rem",
        width:"50vw",
        textAlign:"center"

    }


    return <div style={Profile_style}>
        This is Profile Page.
    </div>
}

export default Profile;