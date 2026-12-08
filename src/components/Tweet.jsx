import ProfileImage from "./ProfileImage";
import Timestamp from "./Timestamp";
import User from "./User";
import Message from "./Message";
import Action from "./Action";

function Tweet({tweet : {user, timestamp, message}}) {
  const IMAGE_URL = user.image
  const USER_NAME = user.name
  const USER_HANDLE = user.handle
  return (
    <div className="tweet">
      <ProfileImage image={IMAGE_URL} />

      <div className="body">
        <div className="top">
          <User name={USER_NAME} handle={USER_HANDLE}/>
          <Timestamp time={timestamp}/>
        </div>

        <Message message={message}/>

        <Action />
      </div>

      <i className="fas fa-ellipsis-h"></i>
    </div>
  );
}

export default Tweet;
