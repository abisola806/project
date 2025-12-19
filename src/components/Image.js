function Image({ image, name }) {
  return (
    <img src={image} alt={name} style={{ width: "100%" }} />
  );
}

export default Image;
