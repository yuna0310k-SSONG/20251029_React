const Image = ({ thumbnail }) => {
  return (
    <div style={{ width: "300px", height: "400px" }}>
      <img
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        src={thumbnail}
        alt=""
      />
    </div>
  );
};

export default Image;
