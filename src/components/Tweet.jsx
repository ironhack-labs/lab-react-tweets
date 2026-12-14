import User from "./User.jsx";
import Timestamp from "./TimeStamp.jsx";
import Message from "./Message.jsx";
import ProfileImage from "./ProfileImage.jsx";
import Actions from "./Actions.jsx";

function Tweet( {tweet}) {
  return (
    <div className="tweet">
      <ProfileImage image={tweet.user.image} />

      <div className="body">
        <div className="top">
          <User name={tweet.user.name} handle={tweet.user.handle} />
          <Timestamp time={tweet.timestamp} />
        </div>

        <Message message={tweet.message} />
        <Actions />
      </div>

      <i className="fas fa-ellipsis-h"></i>
    </div>
  );
}

export default Tweet;
