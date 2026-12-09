function Timestamp(tweet) {
  const { time } = tweet;
  return <span className="timestamp">{time}</span>;
}

export default Timestamp;
