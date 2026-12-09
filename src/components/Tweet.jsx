import User from "./User.jsx";
import Timestamp from "./Timestamp.jsx";
import Message from "./Message.jsx";
import ProfileImage from "./ProfileImage.jsx";
import Actions from "./Actions.jsx";

function Tweet(props) {
  return (
    <div className="tweet">
      <ProfileImage image={props.tweet.user.image}></ProfileImage>

      <div className="body">
        <div className="top">
          <User
            name={props.tweet.user.name}
            handle={props.tweet.user.handle}
          ></User>
          <Timestamp time={props.tweet.timestamp}></Timestamp>
        </div>

        <Message message={props.tweet.message}></Message>

        <div className="actions">
          {/* Font Awesome icons */}
          <Actions />
        </div>
      </div>

      <i className="fas fa-ellipsis-h"></i>
    </div>
  );
}

export default Tweet;
