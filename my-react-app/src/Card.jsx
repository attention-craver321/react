import profilePic from './assets/images.png'

function Card() {
    return (
    <div className="card">
        <img className='card-image' src={profilePic} alt="profile picture" ></img>
        <h2 className='card-title'>shreya</h2>
        <p className='card-text'>i am an it engineer and i like reading</p>
    </div>
    );
}

export default Card